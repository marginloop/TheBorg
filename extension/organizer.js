const INBOX_TITLE = "Inbox";
const UNCATEGORIZED_TITLE = `${DDC_DEFAULT_FOLDER.code} - ${DDC_DEFAULT_FOLDER.name}`;
const STORAGE_KEYS = {
  backup: "bookmarkBackup",
  setupComplete: "setupComplete"
};

let initializationPromise = null;
let structure = null;

async function getRootNode() {
  const tree = await browser.bookmarks.getTree();
  return tree[0];
}

async function chooseInboxParentId() {
  const root = await getRootNode();
  const candidates = root.children || [];
  const priorityChecks = [
    (node) => node.id && node.id.includes("unfiled"),
    (node) => node.id && node.id.includes("menu"),
    (node) => node.id && node.id.includes("toolbar")
  ];

  for (const check of priorityChecks) {
    const match = candidates.find((node) => check(node));
    if (match) {
      return match.id;
    }
  }

  return candidates.length ? candidates[0].id : root.id;
}

async function getOrCreateFolder(parentId, title) {
  const children = await browser.bookmarks.getChildren(parentId);
  const existing = children.find((child) => child.type === "folder" && child.title === title);
  if (existing) {
    return existing;
  }
  return browser.bookmarks.create({ parentId, title });
}

function formatFolderTitle(ddcNode) {
  return `${ddcNode.code} - ${ddcNode.name}`;
}

async function buildFolderStructure(parentId, nodes, folderMap, parentCode = null) {
  for (const node of nodes) {
    const folderTitle = formatFolderTitle(node);
    const folder = await getOrCreateFolder(parentId, folderTitle);
    folderMap.set(node.code, {
      id: folder.id,
      title: folder.title,
      parentCode,
      code: node.code
    });
    if (node.children && node.children.length) {
      await buildFolderStructure(folder.id, node.children, folderMap, node.code);
    }
  }
}

async function ensureInboxStructure() {
  const parentId = await chooseInboxParentId();
  const inboxFolder = await getOrCreateFolder(parentId, INBOX_TITLE);
  const folderMap = new Map();
  await buildFolderStructure(inboxFolder.id, DDC_TREE, folderMap, null);
  const uncategorizedFolder = await getOrCreateFolder(inboxFolder.id, UNCATEGORIZED_TITLE);
  folderMap.set(DDC_DEFAULT_FOLDER.code, {
    id: uncategorizedFolder.id,
    title: uncategorizedFolder.title,
    parentCode: null,
    code: DDC_DEFAULT_FOLDER.code
  });

  const inboxFolderIds = new Set(Array.from(folderMap.values()).map((entry) => entry.id));
  inboxFolderIds.add(inboxFolder.id);

  return {
    inboxId: inboxFolder.id,
    inboxTitle: inboxFolder.title,
    folderMap,
    uncategorizedId: uncategorizedFolder.id,
    inboxFolderIds
  };
}

async function backupBookmarks() {
  const tree = await browser.bookmarks.getTree();
  const backup = {
    createdAt: new Date().toISOString(),
    tree
  };
  await browser.storage.local.set({ [STORAGE_KEYS.backup]: backup });
}

function isInInboxFolder(parentId) {
  return structure && structure.inboxFolderIds.has(parentId);
}

function resolveTargetFolderId(classification) {
  if (!structure) {
    return null;
  }
  const codes = classification.codePath || [];
  for (let index = codes.length - 1; index >= 0; index -= 1) {
    const code = codes[index];
    const info = structure.folderMap.get(code);
    if (info) {
      return info.id;
    }
  }
  const fallback = structure.folderMap.get(DDC_DEFAULT_FOLDER.code);
  return fallback ? fallback.id : null;
}

async function placeBookmark(bookmark) {
  if (!bookmark || !bookmark.url) {
    return;
  }
  if (isInInboxFolder(bookmark.parentId)) {
    return;
  }

  const classification = DDCClassifier.classifyBookmark(bookmark);
  const targetFolderId = resolveTargetFolderId(classification);
  if (!targetFolderId || bookmark.parentId === targetFolderId) {
    return;
  }

  try {
    await browser.bookmarks.move(bookmark.id, { parentId: targetFolderId });
  } catch (error) {
    console.error("Failed to move bookmark", bookmark, error);
  }
}

async function gatherBookmarksOutsideInbox() {
  const root = await getRootNode();
  const pending = [];

  function traverse(node, insideInbox) {
    const inInbox = insideInbox || node.id === structure.inboxId;
    if (node.type === "bookmark" && !inInbox) {
      pending.push(node);
      return;
    }
    if (!node.children) {
      return;
    }
    node.children.forEach((child) => traverse(child, inInbox));
  }

  traverse(root, false);
  return pending;
}

async function reorganizeAllBookmarks() {
  const bookmarks = await gatherBookmarksOutsideInbox();
  for (const bookmark of bookmarks) {
    // Refresh parentId values because the traversal tree might be stale after moves.
    try {
      const [fresh] = await browser.bookmarks.get(bookmark.id);
      if (fresh) {
        await placeBookmark(fresh);
      }
    } catch (error) {
      console.error("Failed to refresh bookmark before moving", bookmark.id, error);
    }
  }
}

async function initialize() {
  if (initializationPromise) {
    return initializationPromise;
  }

  initializationPromise = (async () => {
    structure = await ensureInboxStructure();
    const stored = await browser.storage.local.get({ [STORAGE_KEYS.setupComplete]: false });
    if (!stored[STORAGE_KEYS.setupComplete]) {
      await backupBookmarks();
      await reorganizeAllBookmarks();
      await browser.storage.local.set({
        [STORAGE_KEYS.setupComplete]: true,
        setupCompletedAt: new Date().toISOString()
      });
    }
  })();

  return initializationPromise.catch((error) => {
    console.error("Initialization failed", error);
    throw error;
  });
}

async function ensureStructureReady() {
  try {
    await initialize();
  } catch (error) {
    console.error("Failed to ensure structure ready", error);
  }
}

browser.runtime.onInstalled.addListener(() => {
  ensureStructureReady();
});

ensureStructureReady();

browser.bookmarks.onCreated.addListener(async (id, bookmark) => {
  await ensureStructureReady();
  if (bookmark.type === "folder") {
    return;
  }
  try {
    await placeBookmark({ ...bookmark, id });
  } catch (error) {
    console.error("Failed to place newly created bookmark", id, error);
  }
});

browser.bookmarks.onChanged.addListener(async (id, changeInfo) => {
  await ensureStructureReady();
  if (!changeInfo.url && !changeInfo.title) {
    return;
  }
  try {
    const [bookmark] = await browser.bookmarks.get(id);
    if (bookmark && bookmark.type === "bookmark" && !isInInboxFolder(bookmark.parentId)) {
      await placeBookmark(bookmark);
    }
  } catch (error) {
    console.error("Failed to handle bookmark change", id, error);
  }
});

browser.bookmarks.onMoved.addListener(async (id, moveInfo) => {
  await ensureStructureReady();
  try {
    const [bookmark] = await browser.bookmarks.get(id);
    if (bookmark && bookmark.type === "bookmark" && !isInInboxFolder(bookmark.parentId)) {
      await placeBookmark(bookmark);
    }
  } catch (error) {
    console.error("Failed to handle bookmark move", id, error);
  }
});

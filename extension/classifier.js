(function() {
  const FLATTENED_CLASSES = [];
  const CODE_TO_ENTRY = new Map();

  function normalizeDomain(domain) {
    return domain.replace(/^https?:\/\//, '').replace(/^www\./, '').toLowerCase();
  }

  function collectClasses(node, path) {
    const keywords = (node.keywords || []).map((kw) => kw.toLowerCase());
    const domains = (node.domains || []).map(normalizeDomain);
    const currentPath = [...path, node];
    const entry = {
      code: node.code,
      name: node.name,
      keywords,
      domains,
      path: currentPath.map((n) => n.code),
      depth: currentPath.length,
      isLeaf: !node.children || node.children.length === 0
    };
    FLATTENED_CLASSES.push(entry);
    CODE_TO_ENTRY.set(entry.code, entry);
    if (node.children) {
      node.children.forEach((child) => collectClasses(child, currentPath));
    }
  }

  (DDC_TREE || []).forEach((root) => collectClasses(root, []));

  const LEAF_CLASSES = FLATTENED_CLASSES.filter((entry) => entry.isLeaf);
  const TOP_LEVEL_CLASSES = FLATTENED_CLASSES.filter((entry) => entry.depth === 1);

  function tokenize(text) {
    return text
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter(Boolean);
  }

  function getHostname(url) {
    try {
      const { hostname } = new URL(url);
      return hostname.toLowerCase();
    } catch (err) {
      return '';
    }
  }

  function stripSubdomain(host) {
    if (!host) {
      return host;
    }
    const parts = host.split('.');
    if (parts.length <= 2) {
      return host;
    }
    return parts.slice(-2).join('.');
  }

  function scoreEntry(entry, context) {
    const { hostname, baseDomain, text, tokens, tokenSet } = context;
    let score = 0;

    entry.domains.forEach((domain) => {
      if (hostname === domain) {
        score += 10;
      } else if (hostname.endsWith(`.${domain}`)) {
        score += 8;
      } else if (baseDomain === domain) {
        score += 7;
      }
    });

    entry.keywords.forEach((keyword) => {
      if (keyword.includes(' ')) {
        if (text.includes(keyword)) {
          score += 3;
        }
        return;
      }
      if (tokenSet.has(keyword)) {
        score += 3;
        return;
      }
      const tokenMatch = tokens.some((token) => token.startsWith(keyword));
      if (tokenMatch) {
        score += 1;
      }
    });

    if (entry.depth === 1 && score > 0) {
      score += 0.5;
    }

    return score;
  }

  function classifyBookmark(bookmark) {
    const title = (bookmark.title || '').trim();
    const url = bookmark.url || '';
    const hostname = getHostname(url);
    const baseDomain = stripSubdomain(hostname);
    const text = `${title} ${url}`.toLowerCase();
    const tokens = tokenize(text);
    const tokenSet = new Set(tokens);
    const context = { hostname, baseDomain, text, tokens, tokenSet };

    let bestLeaf = null;
    LEAF_CLASSES.forEach((entry) => {
      const score = scoreEntry(entry, context);
      if (!bestLeaf || score > bestLeaf.score) {
        bestLeaf = { entry, score };
      }
    });

    let bestOverall = { entry: null, score: 0 };
    FLATTENED_CLASSES.forEach((entry) => {
      const score = scoreEntry(entry, context);
      if (!bestOverall.entry || score > bestOverall.score) {
        bestOverall = { entry, score };
      }
    });

    if (bestLeaf && bestLeaf.score >= 3) {
      return {
        codePath: bestLeaf.entry.path,
        leaf: bestLeaf.entry,
        score: bestLeaf.score
      };
    }

    if (bestOverall.entry && bestOverall.score >= 2) {
      return {
        codePath: bestOverall.entry.path,
        leaf: bestOverall.entry,
        score: bestOverall.score
      };
    }

    return {
      codePath: [DDC_DEFAULT_FOLDER.code],
      leaf: DDC_DEFAULT_FOLDER,
      score: 0
    };
  }

  function getEntryByCode(code) {
    return CODE_TO_ENTRY.get(code) || null;
  }

  function getPathForCode(code) {
    const entry = getEntryByCode(code);
    return entry ? entry.path : [code];
  }

  const globalObject = typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this);
  globalObject.DDCClassifier = {
    classifyBookmark,
    getEntryByCode,
    getPathForCode,
    tree: DDC_TREE
  };
})();

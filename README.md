# TheBorg – Dewey Bookmark Organizer

This Firefox extension reorganizes all of your bookmarks into a Dewey Decimal inspired hierarchy. On the first run it creates an `Inbox` folder (under Other Bookmarks by default), backs up your existing bookmark tree, and then files every bookmark into a corresponding Dewey category subfolder. After the initial organization it watches for new or changed bookmarks and files them automatically.

## Features
- Dewey Decimal hierarchy generated under a single `Inbox` folder
- Static keyword/domain map for lightweight, offline bookmark classification
- Automatic backup of the original bookmark tree stored in `browser.storage.local`
- Continuous monitoring of bookmark additions, moves, and edits to keep things sorted

## Project layout
```
extension/
├── manifest.json       # Firefox WebExtension manifest (MV2)
├── ddc-data.js         # Dewey Decimal hierarchy and keyword/domain metadata
├── classifier.js       # Heuristic classifier that maps bookmarks to Dewey codes
└── organizer.js        # Background logic for backups, folder creation, and sorting
```

## Running the extension locally
1. Open Firefox and navigate to `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…**.
3. Select the `extension/manifest.json` file from this repository.
4. Trigger a re-sort any time with a browser restart or by toggling the extension off/on from `about:addons`.

The extension keeps a copy of the original bookmark tree in `browser.storage.local` under the `bookmarkBackup` key. You can inspect it using the built-in storage inspector at `about:debugging` if you need to restore anything manually.

## Next steps
- Expand the keyword/domain mapping for better coverage of your personal browsing habits.
- Add a browser action UI that lets you trigger a rescan or export/restore the saved backup.
- Package and sign the extension if you want to distribute it broadly.

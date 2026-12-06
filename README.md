# mdtoc

A VS Code extension that inserts a table of contents into Markdown files.

## Usage

Open a Markdown file, place the cursor where the table of contents should go, and run
**mdtoc: Insert table of contents** from the Command Palette. Headings inside fenced code
blocks are skipped, and anchors follow GitHub's slug rules.

## Development

```sh
npm install
npm run compile   # type-check and bundle with esbuild into dist/
npm run watch     # rebuild on change
npm test          # run the tests in a VS Code instance via @vscode/test-electron
```

Press F5 in VS Code to launch an Extension Development Host.

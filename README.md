# mdtoc

A VS Code extension that inserts a table of contents into Markdown files.

## Usage

Open a Markdown file, place the cursor where the table of contents should go, and run
**mdtoc: Insert table of contents** in any of these ways:

- Press `Ctrl+Shift+Alt+T` (`Cmd+Shift+Alt+T` on macOS).
- Open the Command Palette and search for "mdtoc".
- Right-click in the editor and choose **Insert table of contents**.

The table of contents is a nested list linking to every heading in the file. Headings
inside fenced code blocks are skipped, and anchors follow GitHub's slug rules.

To change the hotkey, open **Keyboard Shortcuts** and search for `mdtoc.insertToc`.

## Development

```sh
npm install
npm run compile   # type-check and bundle with esbuild into dist/
npm run watch     # rebuild on change
npm test          # run the tests in a VS Code instance via @vscode/test-electron
```

Press F5 in VS Code to launch an Extension Development Host.

## Publishing

Releases go to the VS Code Marketplace from GitHub Actions with Trusted Publishing,
so no access token is stored in the repository.

1. Bump `version` in `package.json` and commit.
2. Tag the commit with the same version and push the tag: `git tag v0.0.2 && git push origin v0.0.2`.

The [Publish workflow](.github/workflows/publish.yml) runs the tests and publishes. It can
also be started by hand from the Actions tab.

## License

[MIT](LICENSE)

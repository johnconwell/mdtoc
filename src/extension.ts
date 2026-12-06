import * as vscode from 'vscode';
import { buildToc } from './toc';

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.commands.registerTextEditorCommand('mdtoc.insertToc', async (editor) => {
      if (editor.document.languageId !== 'markdown') {
        void vscode.window.showWarningMessage('mdtoc: open a Markdown file to insert a table of contents.');
        return;
      }
      const eol = editor.document.eol === vscode.EndOfLine.CRLF ? '\r\n' : '\n';
      const toc = buildToc(editor.document.getText(), eol);
      if (!toc) {
        void vscode.window.showInformationMessage('mdtoc: no headings found.');
        return;
      }
      await editor.edit((edit) => edit.replace(editor.selection, toc + eol));
    }),
  );
}

export function deactivate(): void {}

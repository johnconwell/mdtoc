import * as assert from 'assert';
import * as vscode from 'vscode';

suite('extension', () => {
  teardown(async () => {
    await vscode.commands.executeCommand('workbench.action.closeAllEditors');
  });

  test('registers the mdtoc.insertToc command', async () => {
    const doc = await vscode.workspace.openTextDocument({ language: 'markdown', content: '# A' });
    await vscode.window.showTextDocument(doc);
    await vscode.commands.executeCommand('mdtoc.insertToc');
    const commands = await vscode.commands.getCommands(true);
    assert.ok(commands.includes('mdtoc.insertToc'));
  });

  test('inserts a table of contents at the cursor', async () => {
    const content = '\n# Title\n## Install\n## Usage\n';
    const doc = await vscode.workspace.openTextDocument({ language: 'markdown', content });
    const editor = await vscode.window.showTextDocument(doc);
    editor.selection = new vscode.Selection(0, 0, 0, 0);

    await vscode.commands.executeCommand('mdtoc.insertToc');

    const expected = '- [Title](#title)\n  - [Install](#install)\n  - [Usage](#usage)\n';
    assert.strictEqual(doc.getText(), expected + content);
  });
});

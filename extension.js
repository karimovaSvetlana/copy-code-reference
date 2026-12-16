const vscode = require("vscode");

function activate(context) {
    const disposable = vscode.commands.registerCommand(
        "codeRef.copy",
        async () => {
            const editor = vscode.window.activeTextEditor;

            if (!editor) {
                vscode.window.showWarningMessage(
                    "No active text editor."
                );
                return;
            }

            try {
                const doc = editor.document;
                const sel = editor.selection;

                const path = vscode.workspace.asRelativePath(
                    doc.uri
                );

                const start = sel.start.line + 1;

                const end = sel.end.line + 1 -
                    (!sel.isEmpty && sel.end.character === 0
                        ? 1
                        : 0);

                const lines = start === end
                    ? `${start}`
                    : `${start}-${end}`;

                const code = sel.isEmpty
                    ? doc.lineAt(sel.active.line).text
                    : doc.getText(sel).replace(/\r?\n$/, "");

                const formatted = code
                    .split(/\r?\n/)
                    .map(line => `>>> ${line}`)
                    .join("\n");

                const reference = `${path}:${lines}\n${formatted}`;

                await vscode.env.clipboard.writeText(reference);

                vscode.window.setStatusBarMessage(
                    `Copied: ${path}:${lines}`,
                    2500
                );
            } catch (error) {
                vscode.window.showErrorMessage(
                    `Failed to copy code reference: ${error.message}`
                );
            }
        }
    );

    context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = { activate, deactivate };

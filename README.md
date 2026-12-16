cd ~/Developer/copy-code-reference

cat > README.md <<'EOF'
# Copy Code With Reference

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Marketplace](https://img.shields.io/visual-studio-marketplace/v/lana-dev.copy-code-with-reference)](https://marketplace.visualstudio.com/items?itemName=lana-dev.copy-code-with-reference)
[![Installs](https://img.shields.io/visual-studio-marketplace/i/lana-dev.copy-code-with-reference)](https://marketplace.visualstudio.com/items?itemName=lana-dev.copy-code-with-reference)

A lightweight VS Code extension that copies code together
with its file path and line numbers.

Built for developers, code reviews, technical discussions,
and AI-assisted coding workflows.

## Installation

Install from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=lana-dev.copy-code-with-reference).

Or run:

    code --install-extension lana-dev.copy-code-with-reference

## Features

- Workspace-relative file paths.
- Single line numbers and line ranges.
- Copy selected code or the current line.
- Keyboard shortcuts and editor context menu.
- Remote SSH support.
- No external dependencies.
- No telemetry or network requests.

## Usage

Place your cursor on a line or select a code fragment.

| Platform | Shortcut |
|----------|----------|
| macOS | Cmd + Shift + C |
| Windows | Ctrl + Shift + C |
| Linux | Ctrl + Shift + C |

Alternatively, run **Copy Code Reference** from the Command
Palette or the editor context menu.

If the shortcut conflicts with an existing command,
reassign it in VS Code Keyboard Shortcuts.

## Examples

Single line:

    pyproject.toml:45
    >>> gm = "src.cli:main"

Multiple lines:

    src/cli.py:10-12
    >>> def main():
    >>>     args = parse_args()
    >>>     run(args)

## Use Cases

- Sharing code context with AI coding assistants.
- Code reviews and technical discussions.
- Bug reports and documentation.
- Remote development workflows.

## Privacy

The extension uses the VS Code API to copy code references
to the clipboard. It does not collect or transmit user data.

## License

MIT

## Author

Lana

[LinkedIn](https://www.linkedin.com/in/sikarimova/)
EOF

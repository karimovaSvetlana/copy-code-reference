# Copy Code Reference

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A lightweight Visual Studio Code extension that copies code together with its file path and line numbers.

Designed for developers, code reviews, technical discussions, and AI-assisted coding workflows.

## Features

- Copy code with workspace-relative file paths.
- Include single line numbers or line ranges.
- Copy selected code or the current line.
- Access the command through keyboard shortcuts, the Command Palette, or the editor context menu.
- Support local workspaces and Remote SSH.
- No external dependencies.
- No telemetry or network requests.

## Usage

Place your cursor on a line or select a code fragment.

Press:

| Platform | Shortcut |
|----------|----------|
| macOS | Cmd + Shift + C |
| Windows | Ctrl + Shift + C |
| Linux | Ctrl + Shift + C |

Alternatively, open the Command Palette and run `Copy Code Reference`, or select the command from the editor context menu.

If the shortcut conflicts with an existing command, it can be reassigned in VS Code Keyboard Shortcuts.

## Examples

### Single line

```text
pyproject.toml:45
>>> gm = "src.cli:main"
```

### Multiple lines

```text
src/cli.py:10-12
>>> def main():
>>>     args = parse_args()
>>>     run(args)
```

## Use cases

- Sharing code references with AI coding assistants.
- Providing context to LLMs.
- Code reviews and technical discussions.
- Bug reports and documentation.
- Working with remote development environments.

## Privacy

The extension processes code locally through the VS Code API and writes the result to the clipboard.

It does not collect, store, or transmit user data.

## License

MIT

## Author

Lana

[LinkedIn](https://www.linkedin.com/in/sikarimova/)

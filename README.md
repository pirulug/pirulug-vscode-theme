<div align="center">

<img src="p-icon.jpg" width="150" />

# Pirulug VS Code Theme

![GitHub package.json version](https://img.shields.io/github/package-json/v/pirulug/pirulug-vscode-theme?color=ff0055&style=for-the-badge)
[![GitHub issues](https://img.shields.io/github/issues/pirulug/pirulug-vscode-theme?color=%23ff0055&style=for-the-badge)](https://github.com/pirulug/pirulug-vscode-theme/issues)
[![GitHub forks](https://img.shields.io/github/forks/pirulug/pirulug-vscode-theme?color=ff0055&style=for-the-badge)](https://github.com/pirulug/pirulug-vscode-theme/network)
[![GitHub stars](https://img.shields.io/github/stars/pirulug/pirulug-vscode-theme?color=ff0055&style=for-the-badge)](https://github.com/pirulug/pirulug-vscode-theme/stargazers)
[![GitHub license](https://img.shields.io/github/license/pirulug/pirulug-vscode-theme?color=ff0055&style=for-the-badge)](https://github.com/pirulug/pirulug-vscode-theme/blob/master/LICENSE.txt)

A clean, minimal, and premium VS Code theme that comes in Dark and Light variants. Focused on readability, productivity, and modern aesthetics.

![preview-dark](https://i.imgur.com/iRELxVN.png)

![preview-light](https://i.imgur.com/xX4j9e3.png)

</div>

## Features

- **Modern VS Code UI (1.100+ / 2026)**: Full support for **Chat, Inline Chat, Agents Panel, Command Center, Sticky Scroll, Multi-Diff Editor, Modern Activity Bar, and Charts**.
- **Signature `#ff0055` Accent**: Cohesive primary color integration across **hovers, selections, focus rings, tabs, and active indicators** in both Dark and Light variants.
- **Complete Git & Merge Integration**: Rich styling for **Git file decorations, Source Control Graph (`scmGraph`), Diff Editor, and 3-way Merge Editor**.
- **Harmonized Colors**: Balanced Dark and Light palettes sharing the same "Pirulug" brand identity.
- **Premium Syntax Highlighting**: Semantic-aware highlighting with italics and bold weights for a clean, readable look.
- **Optimized for Web Development**: Enhanced support for **PHP, SCSS, HTML, CSS, JS/TS, JSON, and Pug**.
- **Minimalist Interface**: Reduced UI noise to keep you focused on your code.

## Installation

1. Install theme from the [Marketplace](https://marketplace.visualstudio.com/items?itemName=Pirulug.pirulug-vscode-theme)
2. Go to `File > Preferences > Color Theme`
3. Select `Pirulug Dark` or `Pirulug Light`

## Development

If you want to contribute or build the theme from source:

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Generate the theme JSON files from the source files in `src/`:
   ```bash
   npm run build
   ```
   Or watch for changes while developing:
   ```bash
   npm run watch:dark
   npm run watch:light
   ```
4. Package the extension into a `.vsix` file:
   ```bash
   # Install vsce first if you haven't: npm install -g @vscode/vsce
   vsce package
   ```

## License

[MIT License](LICENSE) 

## Author

Created by [Pirulug](https://github.com/pirulug).
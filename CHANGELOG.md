# Change Log

## v0.3.1

- **PHP Variable Sigil (`$`)**: Removed the separate `punctuation.definition.variable.php` override in both Dark and Light themes so the `$` prefix inherits the exact color and style of its variable (`$this`, parameters, regular variables, and superglobals).
- **Softer String Color (Dark Theme)**: Added a dedicated `theme.string` color (`#f2d675`) in Pirulug Dark for strings and HTML double-quoted strings, reducing visual harshness while preserving contrast.

## v0.3.0

- **Enhanced Syntax Highlighting (Dark & Light Themes)**:
  - **PHP**: Modularized into dedicated language token rules (`leng/php.js`) with distinct bold/italic styling for tags (`<?php`, `?>`), control keywords, language constructs (`echo`, `isset`, `new`), classes/namespaces, function declarations vs. calls, `$` sigils, properties, parameters, `$this`, superglobals (`$_SERVER`), operators, constants, and attributes/PHPDoc.
  - **Rust**: Added full language-specific token rules (`leng/rust.js`) covering attributes (`#[derive(...)]`), control keywords, storage types, modifiers (`pub`, `mut`, `unsafe`), lifetimes (`'a`, `'static`), structs/enums/traits, primitive types, function declarations vs. calls, macros (`println!`), `self`/`Self`, parameters, struct fields, modules, operators, and format placeholders (`{}`, `{:?}`).
  - **JavaScript / TypeScript / JSX**: Modularized into dedicated token rules (`leng/javascript.js`) with rich colors and bold/italic emphasis for control keywords, storage types, modifiers (`async`, `static`, `extends`), arrow functions (`=>`), special operators, function declarations vs. calls, classes/types, global/DOM objects (`window`, `document`, `console`), `this`/`super`, parameters, object properties, template interpolation (`${...}`), JSX/TSX components/tags/props, and JSDoc.
- **Semantic Highlighting Support**:
  - Enabled `semanticHighlighting: true` in both **Pirulug Dark** and **Pirulug Light**.
  - Expanded `semanticTokenColors.js` with full rules for namespaces, classes, structs, enums, interfaces, functions/methods (declarations vs. calls), macros, mutable variables, lifetimes, `self`, parameters, properties, modifiers, decorators, and operators.

## v0.2.0

- **Updated for modern VS Code (1.100+ / 2026 UI)**:
  - Updated `engines.vscode` to `^1.100.0`.
  - Added **Chat, Inline Chat & Agents** color tokens (`chat.*`, `inlineChat.*`, `inlineChatInput.*`, `agents.*`, `agentsPanel.*`, `agentsChatInput.*`, `agentsNewSessionButton.*`, `agentsBadge.*`, `surface.*`).
  - Added **Command Center, Menu & Menubar** colors (`commandCenter.*`, `menu.*`, `menubar.*`).
  - Added **Sticky Scroll** (`editorStickyScroll.*`, `terminalStickyScroll.*`), **Multi-Diff Editor** (`multiDiffEditor.*`), **Minimap Slider**, and **Editor Comments** colors.
  - Added **Modern Activity Bar & Top Activity Bar** tokens (`modernActivityBar.*`, `modernActivityBarItem.*`, `activityBarTop.*`, `activityWarningBadge.*`, `activityErrorBadge.*`).
  - Added **Charts, Toolbar & Action Bar** tokens (`charts.*`, `toolbar.*`, `actionBar.*`).
  - Added **Quick Input, Secondary Buttons, Checkboxes & Status Bar** state tokens (`quickInput.*`, `quickInputList.*`, `button.secondary*`, `checkbox.*`, `statusBarItem.*`).
- **Primary Accent (`#ff0055`) in Hovers, Selections & Focus**:
  - Integrated `theme.primary` across hover states (`list.hoverBackground`, `tab.hoverBackground`, `editor.hoverHighlightBackground`, `editorHoverWidget.border`, `statusBarItem.hoverBackground`, `scrollbarSlider.hoverBackground`, `toolbar.hoverBackground`, `chat.requestBubbleHoverBackground`, etc.).
  - Integrated `theme.primary` across selections and focus (`focusBorder`, `list.activeSelectionBackground`, `list.focusBackground`, `list.focusOutline`, `editorSuggestWidget.selectedBackground`, `peekViewResult.selectionBackground`, `menu.selectionBackground`, `menubar.selectionBackground`, `quickInputList.focusBackground`, `editor.selectionHighlightBackground`, `editor.wordHighlightBackground`).
- **Complete Git, Diff & Merge Integration**:
  - Added full `gitDecoration.*` tokens, `git.blame.editorDecorationForeground`, and Source Control Graph (`scmGraph.*`) colors.
  - Refined `diffEditor.*` and `merge.*` / `mergeEditor.*` colors for clear distinction in both Dark and Light themes.
- **Fixes & Cleanup**:
  - Replaced deprecated `editorIndentGuide.background` / `editorIndentGuide.activeBackground` with `editorIndentGuide.background1` / `editorIndentGuide.activeBackground1`.
  - Fixed `button.hoverBackground` (previously referencing undefined `theme.primaryAlt`).
  - Fixed hardcoded dark borders (`#30373A`) in Light theme (`titleBar.border`, `statusBar.border`, `pickerGroup.border`, `terminal.border`) to use `theme.backgroundLight`.
  - Updated `README.md` with new features and development watch scripts.

## v0.1.1

- **Harmonized source logic** between Dark and Light themes for better consistency.
- **Fixed semantic tokens structure** bug that prevented some colors from applying correctly.
- **Improved syntax highlighting** for several web languages:
  - **Pug**: Added support for tags, attributes, and comments (`//`, `//-`).
  - **PHP**: Refined variable highlighting and keywords.
  - **CSS/SCSS**: Improved selector and property distinction.
  - **JS/TS**: Better keyword and function highlighting using the new premium palette.
- Fixed typo in Light theme name in the metadata.
- Standardized all internal variables to use the centralized theme palette.

## v0.1.0

- Full color palette refinement for **Dark and Light** themes
- Improved **color synergy** across the theme using `primary` as the base accent
- Enhanced visuals for **Editor, Panels, Widgets, Tabs, and Notifications**
- Contrast adjustments for better readability on dark and light backgrounds
- Extensive **tokenColors** review and improvements for:
  - PHP (classes, functions, variables, keywords)
  - HTML (tags, attributes, strings, comments)
  - SCSS (variables, @rules, !important, mixins)
  - JSON (keys and strings with external colors in palette harmony)
- Improved selection, highlight, and active state visibility
- Theme prepared for future stable releases

## v0.0.9

- Error checking

## v0.0.8

- Error checking

## v0.0.7

- Error checking

## v0.0.6

- Error checking

## v0.0.5

- Error checking

## v0.0.4

- Error checking
- resolve bug
- change of colors
- background color change
- plus

## v0.0.3

- Error checking

## v0.0.2

- New icon

## v0.0.1

- Initial release

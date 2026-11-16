# Change Log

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

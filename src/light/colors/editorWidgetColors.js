const theme = require("../theme");

// Editor Widget Colors
// https://code.visualstudio.com/docs/getstarted/theme-color-reference#_editor-widget-colors

module.exports = {
  "editorWidget.background": theme.backgroundDark,
  "editorWidget.foreground": theme.foreground,
  "editorWidget.border": theme.backgroundLight,
  "editorSuggestWidget.background": theme.backgroundDark,
  "editorSuggestWidget.border": theme.backgroundLight,
  "editorSuggestWidget.foreground": theme.foreground,
  "editorSuggestWidget.highlightForeground": theme.primary,
  "editorSuggestWidget.focusOutline": theme.primary,
  "editorSuggestWidget.selectedBackground": theme.primary + "24",
  "editorSuggestWidget.selectedForeground": theme.foreground,
  "editorSuggestWidget.selectedIconForeground": theme.primary,
  "editorHoverWidget.background": theme.backgroundDark,
  "editorHoverWidget.border": theme.primary + "66",
  "debugExceptionWidget.background": theme.backgroundDark,
  "debugExceptionWidget.border": theme.backgroundLight,
  "editorMarkerNavigation.background": theme.backgroundDark,
  "editorMarkerNavigationError.background": theme.red,
  "editorMarkerNavigationWarning.background": theme.yellow
};

const theme = require("../theme");

// Peek View Colors
// https://code.visualstudio.com/docs/getstarted/theme-color-reference#_peek-view-colors

module.exports = {
  "peekView.border": theme.primary + "66",
  "peekViewEditor.background": theme.backgroundDark,
  "peekViewEditorGutter.background": theme.backgroundDark,
  "peekViewEditor.matchHighlightBackground": theme.primary + "1F",
  "peekViewResult.background": theme.backgroundDark,
  "peekViewResult.fileForeground": theme.foreground,
  "peekViewResult.lineForeground": theme.foreground,
  "peekViewResult.matchHighlightBackground": theme.primary + "1F",
  "peekViewResult.selectionBackground": theme.primary + "24",
  "peekViewResult.selectionForeground": theme.foreground,
  "peekViewTitle.background": theme.backgroundDark,
  "peekViewTitleDescription.foreground": theme.foregroundDark,
  "peekViewTitleLabel.foreground": theme.foreground,
};

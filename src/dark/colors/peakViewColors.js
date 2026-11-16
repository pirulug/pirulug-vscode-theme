const theme = require("../theme");

// Peek View Colors
// https://code.visualstudio.com/docs/getstarted/theme-color-reference#_peek-view-colors

module.exports = {
  "peekView.border": theme.primary + "66",
  "peekViewEditor.background": theme.backgroundDark,
  "peekViewEditorGutter.background": theme.backgroundDark,
  "peekViewEditor.matchHighlightBackground": theme.primary + "26",
  "peekViewResult.background": theme.backgroundDark,
  "peekViewResult.fileForeground": theme.foreground,
  "peekViewResult.lineForeground": theme.foreground,
  "peekViewResult.matchHighlightBackground": theme.primary + "26",
  "peekViewResult.selectionBackground": theme.primary + "2E",
  "peekViewResult.selectionForeground": theme.foreground,
  "peekViewTitle.background": theme.backgroundDark,
  "peekViewTitleDescription.foreground": theme.foregroundDark,
  "peekViewTitleLabel.foreground": theme.foreground
};

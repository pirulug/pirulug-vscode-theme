const theme = require("../theme");

// Diff Editor Colors
// https://code.visualstudio.com/docs/getstarted/theme-color-reference#_diff-editor-colors

module.exports = {
  "diffEditor.insertedTextBackground": theme.green + "24",
  "diffEditor.insertedLineBackground": theme.green + "1A",
  "diffEditor.insertedTextBorder": theme.transparent,
  "diffEditor.removedTextBackground": theme.red + "24",
  "diffEditor.removedLineBackground": theme.red + "1A",
  "diffEditor.removedTextBorder": theme.transparent,
  "diffEditorGutter.insertedLineBackground": theme.green + "33",
  "diffEditorGutter.removedLineBackground": theme.red + "33",
  "diffEditorOverview.insertedForeground": theme.green + "80",
  "diffEditorOverview.removedForeground": theme.red + "80",
  "diffEditor.diagonalFill": theme.backgroundLight + "66",
  "diffEditor.unchangedRegionBackground": theme.backgroundDark,
  "diffEditor.unchangedRegionForeground": theme.foregroundDark,
  "diffEditor.unchangedCodeBackground": theme.backgroundDark + "80",
  "multiDiffEditor.headerBackground": theme.backgroundDark,
  "multiDiffEditor.background": theme.background,
  "multiDiffEditor.border": theme.backgroundLight,
};

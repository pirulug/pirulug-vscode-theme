const theme = require("../theme");

// Merge Conflicts
// https://code.visualstudio.com/docs/getstarted/theme-color-reference#_merge-conflicts

module.exports = {
  "merge.currentHeaderBackground": theme.green + "33",
  "merge.currentContentBackground": theme.green + "14",
  "merge.incomingHeaderBackground": theme.blue + "33",
  "merge.incomingContentBackground": theme.blue + "14",
  "merge.commonHeaderBackground": theme.purple + "33",
  "merge.commonContentBackground": theme.purple + "14",
  "merge.border": theme.backgroundLight,
  "editorOverviewRuler.currentContentForeground": theme.green,
  "editorOverviewRuler.incomingContentForeground": theme.blue,
  "editorOverviewRuler.commonContentForeground": theme.purple,

  "mergeEditor.change.background": theme.blue + "14",
  "mergeEditor.change.word.background": theme.blue + "26",
  "mergeEditor.conflict.unhandledUnfocused.border": theme.orange + "66",
  "mergeEditor.conflict.unhandledFocused.border": theme.primary,
  "mergeEditor.conflict.handledUnfocused.border": theme.green + "66",
  "mergeEditor.conflict.handledFocused.border": theme.green,
};

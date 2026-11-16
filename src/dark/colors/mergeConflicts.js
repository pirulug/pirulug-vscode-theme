const theme = require("../theme");

// Merge Conflicts
// https://code.visualstudio.com/docs/getstarted/theme-color-reference#_merge-conflicts

module.exports = {
  "merge.currentHeaderBackground": theme.green + "4D",
  "merge.currentContentBackground": theme.green + "1F",
  "merge.incomingHeaderBackground": theme.blue + "4D",
  "merge.incomingContentBackground": theme.blue + "1F",
  "merge.commonHeaderBackground": theme.purple + "4D",
  "merge.commonContentBackground": theme.purple + "1F",
  "merge.border": theme.backgroundLight,
  "editorOverviewRuler.currentContentForeground": theme.green,
  "editorOverviewRuler.incomingContentForeground": theme.blue,
  "editorOverviewRuler.commonContentForeground": theme.purple,

  "mergeEditor.change.background": theme.blue + "1A",
  "mergeEditor.change.word.background": theme.blue + "33",
  "mergeEditor.conflict.unhandledUnfocused.border": theme.orange + "66",
  "mergeEditor.conflict.unhandledFocused.border": theme.primary,
  "mergeEditor.conflict.handledUnfocused.border": theme.green + "66",
  "mergeEditor.conflict.handledFocused.border": theme.green,
};

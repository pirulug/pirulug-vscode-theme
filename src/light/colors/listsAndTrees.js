const theme = require("../theme");

// Lists and Trees
// https://code.visualstudio.com/docs/getstarted/theme-color-reference#_lists-and-trees

module.exports = {
  "list.activeSelectionBackground": theme.primary + "24",
  "list.activeSelectionForeground": theme.foreground,
  "list.activeSelectionIconForeground": theme.primary,
  "list.dropBackground": theme.primary + "1F",
  "list.focusBackground": theme.primary + "1F",
  "list.focusForeground": theme.foreground,
  "list.focusOutline": theme.primary + "80",
  "list.highlightForeground": theme.primary,
  "list.hoverBackground": theme.primary + "1A",
  "list.hoverForeground": theme.foreground,
  "list.inactiveSelectionBackground": theme.primary + "17",
  "list.inactiveSelectionForeground": theme.foreground,
  "list.inactiveFocusBackground": theme.primary + "12",
  "list.invalidItemForeground": theme.red,
  "list.errorForeground": theme.red,
  "list.warningForeground": theme.yellow,
  "listFilterWidget.background": theme.background,
  "listFilterWidget.outline": theme.backgroundLight,
  "listFilterWidget.noMatchesOutline": theme.red,
  "tree.indentGuidesStroke": theme.backgroundLight
};

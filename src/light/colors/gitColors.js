const theme = require("../theme");

// Git Colors
// https://code.visualstudio.com/docs/getstarted/theme-color-reference#_git-colors

module.exports = {
  "gitDecoration.addedResourceForeground": theme.green,
  "gitDecoration.modifiedResourceForeground": theme.blue,
  "gitDecoration.deletedResourceForeground": theme.red,
  "gitDecoration.renamedResourceForeground": theme.cyan,
  "gitDecoration.stageModifiedResourceForeground": theme.blue,
  "gitDecoration.stageDeletedResourceForeground": theme.red,
  "gitDecoration.untrackedResourceForeground": theme.green,
  "gitDecoration.ignoredResourceForeground": theme.foregroundDark + "99",
  "gitDecoration.conflictingResourceForeground": theme.orange,
  "gitDecoration.submoduleResourceForeground": theme.purple,

  "git.blame.editorDecorationForeground": theme.foregroundDark + "99",

  "scmGraph.foreground1": theme.primary,
  "scmGraph.foreground2": theme.blue,
  "scmGraph.foreground3": theme.green,
  "scmGraph.foreground4": theme.purple,
  "scmGraph.foreground5": theme.orange,
  "scmGraph.historyItemHoverAdditionForeground": theme.green,
  "scmGraph.historyItemHoverDeletionForeground": theme.red,
  "scmGraph.historyItemHoverLabelForeground": theme.white,
  "scmGraph.historyItemHoverDefaultLabelBackground": theme.primary,
  "scmGraph.historyItemHoverDefaultLabelForeground": theme.white,
  "scmGraph.historyItemRefColor": theme.primary,
  "scmGraph.historyItemRemoteRefColor": theme.blue,
  "scmGraph.historyItemBaseRefColor": theme.purple,
};

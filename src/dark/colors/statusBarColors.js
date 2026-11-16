const theme = require("../theme");

// Status Bar Colors
// https://code.visualstudio.com/docs/getstarted/theme-color-reference#_status-bar-colors

module.exports = {
  "statusBar.background": theme.background,
  "statusBar.foreground": theme.foregroundDark,
  "statusBar.debuggingBackground": theme.background,
  "statusBar.debuggingForeground": theme.foreground,
  "statusBar.noFolderForeground": theme.foregroundDark,
  "statusBar.noFolderBackground": theme.background,
  "statusBarItem.activeBackground": theme.primary + "33",
  "statusBarItem.hoverBackground": theme.primary + "26",
  "statusBarItem.prominentBackground": theme.background,
  "statusBarItem.prominentHoverBackground": theme.primary + "33",
  "statusBar.border": "#30373A",
  "statusBar.focusBorder": theme.primary,
  "statusBarItem.focusBorder": theme.primary,
  "statusBarItem.hoverForeground": theme.foreground,
  "statusBarItem.remoteBackground": theme.primary,
  "statusBarItem.remoteForeground": theme.background,
  "statusBarItem.errorBackground": theme.red,
  "statusBarItem.errorForeground": theme.background,
  "statusBarItem.warningBackground": theme.yellow,
  "statusBarItem.warningForeground": theme.background,
};

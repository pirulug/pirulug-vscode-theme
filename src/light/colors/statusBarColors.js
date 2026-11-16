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
  "statusBarItem.activeBackground": theme.primary + "26",
  "statusBarItem.hoverBackground": theme.primary + "1F",
  "statusBarItem.prominentBackground": theme.background,
  "statusBarItem.prominentHoverBackground": theme.primary + "26",
  "statusBar.border": theme.backgroundLight,
  "statusBar.focusBorder": theme.primary,
  "statusBarItem.focusBorder": theme.primary,
  "statusBarItem.hoverForeground": theme.foreground,
  "statusBarItem.remoteBackground": theme.primary,
  "statusBarItem.remoteForeground": theme.white,
  "statusBarItem.errorBackground": theme.red,
  "statusBarItem.errorForeground": theme.white,
  "statusBarItem.warningBackground": theme.yellow,
  "statusBarItem.warningForeground": theme.white,
};

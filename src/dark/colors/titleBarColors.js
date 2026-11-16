const theme = require("../theme");

// Title Bar Colors (macOS)
// https://code.visualstudio.com/docs/getstarted/theme-color-reference#_title-bar-colors-macos

module.exports = {
  "titleBar.activeBackground": theme.background,
  "titleBar.activeForeground": theme.foregroundDark,
  "titleBar.inactiveBackground": theme.background,
  "titleBar.inactiveForeground": theme.foregroundDark,
  "titleBar.border": "#30373A",
  "commandCenter.foreground": theme.foreground,
  "commandCenter.activeForeground": theme.foreground,
  "commandCenter.background": theme.backgroundDark,
  "commandCenter.activeBackground": theme.backgroundLight + "4D",
  "commandCenter.border": theme.backgroundLight,
  "commandCenter.activeBorder": theme.primary,
  "menubar.selectionBackground": theme.primary + "26",
  "menubar.selectionForeground": theme.foreground,
  "menu.background": theme.backgroundDark,
  "menu.foreground": theme.foreground,
  "menu.selectionBackground": theme.primary + "2E",
  "menu.selectionForeground": theme.foreground,
  "menu.selectionBorder": theme.transparent,
  "menu.separatorBackground": theme.backgroundLight,
  "menu.border": theme.backgroundLight,
};

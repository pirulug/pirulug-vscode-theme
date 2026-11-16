const theme = require("../theme");

// Title Bar Colors (macOS)
// https://code.visualstudio.com/docs/getstarted/theme-color-reference#_title-bar-colors-macos

module.exports = {
  "titleBar.activeBackground": theme.background,
  "titleBar.activeForeground": theme.foregroundDark,
  "titleBar.inactiveBackground": theme.background,
  "titleBar.inactiveForeground": theme.foregroundDark,
  "titleBar.border": theme.backgroundLight,
  "commandCenter.foreground": theme.foreground,
  "commandCenter.activeForeground": theme.foreground,
  "commandCenter.background": theme.backgroundDark,
  "commandCenter.activeBackground": theme.backgroundLight + "4D",
  "commandCenter.border": theme.backgroundLight,
  "commandCenter.activeBorder": theme.primary,
  "menubar.selectionBackground": theme.primary + "1F",
  "menubar.selectionForeground": theme.foreground,
  "menu.background": theme.background,
  "menu.foreground": theme.foreground,
  "menu.selectionBackground": theme.primary + "24",
  "menu.selectionForeground": theme.foreground,
  "menu.selectionBorder": theme.transparent,
  "menu.separatorBackground": theme.backgroundLight,
  "menu.border": theme.backgroundLight,
};

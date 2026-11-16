const theme = require("../theme");

// Base Colors
// https://code.visualstudio.com/docs/getstarted/theme-color-reference#_base-colors

module.exports = {
  focusBorder: theme.primary,
  foreground: theme.foreground,
  disabledForeground: theme.foregroundDark + "99",
  "icon.foreground": theme.foregroundDark,
  "widget.shadow": theme.transparent,
  "widget.border": theme.backgroundLight,
  "selection.background": theme.primary + "33",
  "sash.hoverBorder": theme.primary,
  descriptionForeground: theme.foregroundDark,
  errorForeground: theme.red,
};

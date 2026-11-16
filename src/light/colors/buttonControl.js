const theme = require("../theme");

// Button Control
// https://code.visualstudio.com/docs/getstarted/theme-color-reference#_button-control

module.exports = {
  "button.background": theme.primary,
  "button.foreground": theme.background,
  "button.hoverBackground": theme.primary + "D9",
  "button.border": theme.transparent,
  "button.secondaryBackground": theme.backgroundLight,
  "button.secondaryForeground": theme.foreground,
  "button.secondaryHoverBackground": theme.primary + "1F",
  "checkbox.background": theme.backgroundDark,
  "checkbox.border": theme.backgroundLight,
  "checkbox.foreground": theme.foreground,
};

const theme = require("../theme");

// Input Control
// https://code.visualstudio.com/docs/getstarted/theme-color-reference#_input-control

module.exports = {
  "input.background": theme.background,
  "input.border": theme.backgroundLight,
  "input.foreground": theme.foreground,
  "input.placeholderForeground": theme.foregroundDark,
  "inputOption.activeBackground": theme.primary + "26",
  "inputOption.activeBorder": theme.foregroundDark,
  "inputOption.activeForeground": theme.foreground,
  "inputValidation.errorBackground": theme.red,
  "inputValidation.errorForeground": theme.foreground,
  "inputValidation.errorBorder": theme.red,
  "inputValidation.infoBackground": theme.blue,
  "inputValidation.infoForeground": theme.foreground,
  "inputValidation.infoBorder": theme.blue,
  "inputValidation.warningBackground": theme.yellow,
  "inputValidation.warningForeground": theme.background,
  "inputValidation.warningBorder": theme.yellow
};

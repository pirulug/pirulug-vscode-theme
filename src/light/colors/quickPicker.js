const theme = require("../theme");

// Quick Picker
// https://code.visualstudio.com/docs/getstarted/theme-color-reference#_quick-picker

module.exports = {
  "pickerGroup.border": theme.backgroundLight,
  "pickerGroup.foreground": theme.foregroundDark,
  "quickInput.background": theme.background,
  "quickInput.foreground": theme.foreground,
  "quickInputTitle.background": theme.backgroundDark,
  "quickInputList.focusBackground": theme.primary + "24",
  "quickInputList.focusForeground": theme.foreground,
  "quickInputList.focusIconForeground": theme.primary,
};

const theme = require("../theme");

// Quick Picker
// https://code.visualstudio.com/docs/getstarted/theme-color-reference#_quick-picker

module.exports = {
  "pickerGroup.border": "#30373A",
  "pickerGroup.foreground": theme.foregroundDark,
  "quickInput.background": theme.backgroundDark,
  "quickInput.foreground": theme.foreground,
  "quickInputTitle.background": theme.background,
  "quickInputList.focusBackground": theme.primary + "2E",
  "quickInputList.focusForeground": theme.foreground,
  "quickInputList.focusIconForeground": theme.primary,
};

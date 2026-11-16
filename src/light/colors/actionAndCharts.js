const theme = require("../theme");

// Action Bar, Toolbar & Charts Colors
// https://code.visualstudio.com/api/references/theme-color

module.exports = {
  "toolbar.hoverBackground": theme.primary + "1F",
  "toolbar.activeBackground": theme.backgroundLight,
  "actionBar.toggledBackground": theme.primary + "26",

  "charts.foreground": theme.foreground,
  "charts.lines": theme.foregroundDark + "80",
  "charts.blue": theme.blue,
  "charts.red": theme.red,
  "charts.yellow": theme.yellow,
  "charts.orange": theme.orange,
  "charts.green": theme.green,
  "charts.purple": theme.purple,
};

const theme = require("../theme");

// Activity Bar
// https://code.visualstudio.com/docs/getstarted/theme-color-reference#_activity-bar

module.exports = {
  "activityBar.background": theme.background,
  "activityBar.dropBackground": theme.backgroundDark,
  "activityBar.foreground": theme.foreground,
  "activityBar.inactiveForeground": theme.foregroundDark,
  "activityBar.border": theme.backgroundLight,
  "activityBar.activeBorder": theme.primary,
  "activityBar.activeBackground": theme.backgroundLight + "33",
  "activityBarBadge.background": theme.primary,
  "activityBarBadge.foreground": theme.foreground,
  "activityBarTop.foreground": theme.foreground,
  "activityBarTop.activeBorder": theme.primary,
  "activityBarTop.inactiveForeground": theme.foregroundDark,
  "modernActivityBar.border": theme.backgroundLight,
  "modernActivityBarItem.activeBackground": theme.primary + "26",
  "modernActivityBarItem.hoverBackground": theme.primary + "1A",
  "activityWarningBadge.background": theme.yellow,
  "activityWarningBadge.foreground": theme.background,
  "activityErrorBadge.background": theme.red,
  "activityErrorBadge.foreground": theme.background,
};

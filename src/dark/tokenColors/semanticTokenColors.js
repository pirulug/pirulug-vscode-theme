const theme = require("../theme");

module.exports = {
  namespace: {
    foreground: theme.blue,
    fontStyle: "italic",
  },
  class: {
    foreground: theme.purple,
    fontStyle: "italic bold",
  },
  struct: {
    foreground: theme.purple,
    fontStyle: "bold",
  },
  enum: {
    foreground: theme.purple,
    fontStyle: "bold",
  },
  enumMember: {
    foreground: theme.purple,
    fontStyle: "bold",
  },
  interface: {
    foreground: theme.purple,
    fontStyle: "italic bold",
  },
  type: {
    foreground: theme.purple,
    fontStyle: "bold",
  },
  typeParameter: {
    foreground: theme.orange,
    fontStyle: "italic bold",
  },
  function: {
    foreground: theme.blue,
    fontStyle: "bold",
  },
  "function.declaration": {
    foreground: theme.green,
    fontStyle: "bold",
  },
  "function.defaultLibrary": {
    foreground: theme.blue,
    fontStyle: "italic",
  },
  method: {
    foreground: theme.blue,
    fontStyle: "bold",
  },
  "method.declaration": {
    foreground: theme.green,
    fontStyle: "bold",
  },
  macro: {
    foreground: theme.primary,
    fontStyle: "italic bold",
  },
  variable: {
    foreground: theme.cyan,
  },
  "variable.mutable": {
    foreground: theme.cyan,
    fontStyle: "underline",
  },
  "variable.defaultLibrary": {
    foreground: theme.orange,
    fontStyle: "bold",
  },
  parameter: {
    foreground: theme.orange,
    fontStyle: "italic",
  },
  property: {
    foreground: theme.green,
    fontStyle: "italic",
  },
  lifetime: {
    foreground: theme.orange,
    fontStyle: "italic bold",
  },
  selfKeyword: {
    foreground: theme.red,
    fontStyle: "italic bold",
  },
  selfTypeKeyword: {
    foreground: theme.red,
    fontStyle: "italic bold",
  },
  keyword: {
    foreground: theme.magenta,
    fontStyle: "italic",
  },
  modifier: {
    foreground: theme.red,
    fontStyle: "italic bold",
  },
  decorator: {
    foreground: theme.orange,
    fontStyle: "italic",
  },
  attribute: {
    foreground: theme.orange,
    fontStyle: "italic",
  },
  operator: {
    foreground: theme.magenta,
    fontStyle: "bold",
  },
  memberOperatorOverload: {
    foreground: theme.magenta,
    fontStyle: "bold",
  },
  operatorOverload: {
    foreground: theme.magenta,
    fontStyle: "bold",
  },
};

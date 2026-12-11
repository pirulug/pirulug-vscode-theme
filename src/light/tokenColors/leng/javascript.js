const theme = require("../../theme");

module.exports = [
  // JS / TS Control Keywords (if, else, return, await, import, export, from, try, catch)
  {
    name: "JS/TS Control Keywords",
    scope: [
      "keyword.control.js",
      "keyword.control.ts",
      "keyword.control.jsx",
      "keyword.control.tsx",
      "keyword.control.flow.js",
      "keyword.control.flow.ts",
      "keyword.control.import.js",
      "keyword.control.export.js",
      "keyword.control.from.js",
      "keyword.control.default.js",
    ],
    settings: {
      fontStyle: "italic bold",
      foreground: theme.magenta,
    },
  },
  // JS / TS Storage Types (const, let, var, function, class, interface, type, enum)
  {
    name: "JS/TS Storage Types",
    scope: [
      "storage.type.js",
      "storage.type.ts",
      "storage.type.jsx",
      "storage.type.tsx",
      "storage.type.function.js",
      "storage.type.function.ts",
      "storage.type.class.js",
      "storage.type.class.ts",
      "storage.type.interface.ts",
      "storage.type.type.ts",
      "storage.type.enum.ts",
    ],
    settings: {
      fontStyle: "italic bold",
      foreground: theme.cyan,
    },
  },
  // JS / TS Storage Modifiers (async, static, readonly, extends, implements)
  {
    name: "JS/TS Storage Modifiers",
    scope: [
      "storage.modifier.js",
      "storage.modifier.ts",
      "storage.modifier.async.js",
      "storage.modifier.async.ts",
      "storage.type.extends.js",
      "storage.type.extends.ts",
    ],
    settings: {
      fontStyle: "italic bold",
      foreground: theme.red,
    },
  },
  // JS / TS Arrow Function (=>)
  {
    name: "JS/TS Arrow Function",
    scope: [
      "storage.type.function.arrow.js",
      "storage.type.function.arrow.ts",
      "storage.type.function.arrow.jsx",
      "storage.type.function.arrow.tsx",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.primary,
    },
  },
  // JS / TS Word Operators (new, typeof, instanceof, delete, in, of, ...)
  {
    name: "JS/TS Special Operators",
    scope: [
      "keyword.operator.new.js",
      "keyword.operator.new.ts",
      "keyword.operator.expression.typeof.js",
      "keyword.operator.expression.typeof.ts",
      "keyword.operator.expression.instanceof.js",
      "keyword.operator.expression.instanceof.ts",
      "keyword.operator.expression.in.js",
      "keyword.operator.expression.of.js",
      "keyword.operator.expression.delete.js",
      "keyword.operator.spread.js",
      "keyword.operator.rest.js",
    ],
    settings: {
      fontStyle: "italic bold",
      foreground: theme.magenta,
    },
  },
  // JS / TS Function & Method Declarations
  {
    name: "JS/TS Function Declarations",
    scope: [
      "entity.name.function.js",
      "entity.name.function.ts",
      "entity.name.function.jsx",
      "entity.name.function.tsx",
      "meta.definition.method.js entity.name.function.js",
      "meta.definition.function.js entity.name.function.js",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.green,
    },
  },
  // JS / TS Function & Method Calls
  {
    name: "JS/TS Function Calls",
    scope: [
      "meta.function-call.js entity.name.function.js",
      "meta.function-call.ts entity.name.function.ts",
      "support.function.js",
      "support.function.ts",
      "support.function.dom.js",
      "support.function.dom.ts",
      "support.function.console.js",
      "support.function.console.ts",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.blue,
    },
  },
  // JS / TS Classes, Types, Interfaces & Built-in Classes (Array, Promise, Map)
  {
    name: "JS/TS Classes and Types",
    scope: [
      "entity.name.type.class.js",
      "entity.name.type.class.ts",
      "entity.name.type.interface.ts",
      "entity.name.type.alias.ts",
      "entity.name.type.ts",
      "entity.other.inherited-class.js",
      "entity.other.inherited-class.ts",
      "support.class.builtin.js",
      "support.class.builtin.ts",
      "support.class.js",
      "support.class.ts",
    ],
    settings: {
      fontStyle: "italic bold",
      foreground: theme.purple,
    },
  },
  // JS / TS Global & DOM Objects (window, document, console, process)
  {
    name: "JS/TS Global and DOM Objects",
    scope: [
      "support.variable.dom.js",
      "support.variable.dom.ts",
      "support.variable.object.process.js",
      "support.variable.object.node.js",
      "support.class.console.js",
      "support.class.console.ts",
      "support.constant.dom.js",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.orange,
    },
  },
  // JS / TS this & super
  {
    name: "JS/TS this and super",
    scope: [
      "variable.language.this",
      "variable.language.this.js",
      "variable.language.this.ts",
      "variable.language.super.js",
      "variable.language.super.ts",
    ],
    settings: {
      fontStyle: "italic bold",
      foreground: theme.red,
    },
  },
  // JS / TS Parameters
  {
    name: "JS/TS Parameters",
    scope: [
      "variable.parameter.js",
      "variable.parameter.ts",
      "variable.parameter.jsx",
      "variable.parameter.tsx",
    ],
    settings: {
      fontStyle: "italic",
      foreground: theme.orange,
    },
  },
  // JS / TS Object Variables & Properties
  {
    name: "JS/TS Object Variables",
    scope: [
      "variable.other.object.js",
      "variable.other.object.ts",
      "variable.other.constant.js",
      "variable.other.constant.ts",
    ],
    settings: {
      foreground: theme.cyan,
    },
  },
  {
    name: "JS/TS Object Properties and Keys",
    scope: [
      "variable.other.property.js",
      "variable.other.property.ts",
      "variable.other.object.property.js",
      "variable.other.object.property.ts",
      "meta.object-literal.key.js",
      "meta.object-literal.key.ts",
    ],
    settings: {
      fontStyle: "italic",
      foreground: theme.green,
    },
  },
  // JS / TS Template Expression (${...})
  {
    name: "JS/TS Template Interpolation",
    scope: [
      "punctuation.definition.template-expression.begin.js",
      "punctuation.definition.template-expression.end.js",
      "punctuation.definition.template-expression.begin.ts",
      "punctuation.definition.template-expression.end.ts",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.primary,
    },
  },
  // JS / TS Constants, Booleans, null, undefined, Numbers
  {
    name: "JS/TS Constants and Numbers",
    scope: [
      "constant.language.boolean.true.js",
      "constant.language.boolean.false.js",
      "constant.language.null.js",
      "constant.language.undefined.js",
      "constant.language.js",
      "constant.language.ts",
      "constant.numeric.js",
      "constant.numeric.ts",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.purple,
    },
  },
  // JSX / TSX Components, Tags & Props
  {
    name: "JSX/TSX Components",
    scope: [
      "support.class.component.js",
      "support.class.component.jsx",
      "support.class.component.tsx",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.purple,
    },
  },
  {
    name: "JSX/TSX Tags",
    scope: [
      "entity.name.tag.js",
      "entity.name.tag.jsx",
      "entity.name.tag.tsx",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.magenta,
    },
  },
  {
    name: "JSX/TSX Attributes",
    scope: [
      "entity.other.attribute-name.js",
      "entity.other.attribute-name.jsx",
      "entity.other.attribute-name.tsx",
    ],
    settings: {
      fontStyle: "italic",
      foreground: theme.cyan,
    },
  },
  // JSDoc
  {
    name: "JSDoc Tags",
    scope: [
      "storage.type.class.jsdoc",
      "entity.name.type.instance.jsdoc",
      "variable.other.jsdoc",
    ],
    settings: {
      fontStyle: "italic",
      foreground: theme.orange,
    },
  },
];

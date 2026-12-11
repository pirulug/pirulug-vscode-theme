const theme = require("../../theme");

module.exports = [
  // PHP Tags (<?php, <?=, ?>)
  {
    name: "PHP Tags",
    scope: [
      "punctuation.section.embedded.begin.php",
      "punctuation.section.embedded.end.php",
      "punctuation.section.embedded.begin.metatag.php",
      "punctuation.section.embedded.end.metatag.php",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.primary,
    },
  },
  // PHP Control Keywords (if, else, return, foreach, match, namespace, use)
  {
    name: "PHP Control Keywords",
    scope: [
      "keyword.control.php",
      "keyword.control.import.include.php",
      "keyword.other.namespace.php",
      "keyword.other.use.php",
      "keyword.other.use-as.php",
    ],
    settings: {
      fontStyle: "italic bold",
      foreground: theme.magenta,
    },
  },
  // PHP Language Constructs (echo, print, isset, empty, new, exit, die)
  {
    name: "PHP Language Constructs",
    scope: [
      "support.function.construct.php",
      "support.function.construct.output.php",
      "keyword.other.new.php",
      "keyword.other.clone.php",
    ],
    settings: {
      fontStyle: "italic bold",
      foreground: theme.red,
    },
  },
  // PHP Storage Types (class, function, var, interface, trait, enum, const)
  {
    name: "PHP Storage Types",
    scope: [
      "storage.type.php",
      "storage.type.class.php",
      "storage.type.function.php",
      "storage.type.interface.php",
      "storage.type.trait.php",
      "storage.type.enum.php",
    ],
    settings: {
      fontStyle: "italic bold",
      foreground: theme.cyan,
    },
  },
  // PHP Storage Modifiers (public, private, protected, static, extends, implements)
  {
    name: "PHP Storage Modifiers",
    scope: [
      "storage.modifier.php",
      "storage.modifier.extends.php",
      "storage.modifier.implements.php",
    ],
    settings: {
      fontStyle: "italic",
      foreground: theme.magenta,
    },
  },
  // PHP Classes, Interfaces, Traits & Namespaces
  {
    name: "PHP Classes and Types",
    scope: [
      "entity.name.type.class.php",
      "entity.name.type.interface.php",
      "entity.name.type.trait.php",
      "entity.name.type.enum.php",
      "entity.other.inherited-class.php",
      "support.class.php",
      "support.other.namespace.php",
      "entity.name.type.namespace.php",
    ],
    settings: {
      fontStyle: "italic bold",
      foreground: theme.purple,
    },
  },
  // PHP Function & Method Declarations
  {
    name: "PHP Function Declarations",
    scope: [
      "entity.name.function.php",
      "support.function.magic.php",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.green,
    },
  },
  // PHP Function & Method Calls
  {
    name: "PHP Function Calls",
    scope: [
      "meta.function-call.php entity.name.function.php",
      "entity.name.function.call.php",
      "meta.method-call.php entity.name.function.php",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.blue,
    },
  },
  // PHP Built-in Library Functions (header, strlen, array_map, etc.)
  {
    name: "PHP Built-in Functions",
    scope: [
      "support.function.php",
      "support.function.string.php",
      "support.function.array.php",
      "support.function.builtin_functions.php",
      "support.function.core.php",
      "support.function.misc.php",
      "support.function.var.php",
      "support.function.file.php",
      "support.function.datetime.php",
    ],
    settings: {
      fontStyle: "italic",
      foreground: theme.blue,
    },
  },
  // PHP Variable Sigil ($)
  {
    name: "PHP Variable Sigil",
    scope: ["punctuation.definition.variable.php"],
    settings: {
      foreground: theme.primary,
    },
  },
  // PHP Variables
  {
    name: "PHP Variables",
    scope: [
      "variable.other.php",
      "variable.other.readwrite.php",
    ],
    settings: {
      foreground: theme.cyan,
    },
  },
  // PHP Parameters
  {
    name: "PHP Parameters",
    scope: [
      "variable.parameter.php",
      "meta.function.parameters.php variable.other.php",
    ],
    settings: {
      fontStyle: "italic",
      foreground: theme.orange,
    },
  },
  // PHP Object Properties ($this->edible)
  {
    name: "PHP Properties",
    scope: ["variable.other.property.php"],
    settings: {
      fontStyle: "italic",
      foreground: theme.green,
    },
  },
  // PHP $this
  {
    name: "PHP $this",
    scope: ["variable.language.this.php"],
    settings: {
      fontStyle: "italic bold",
      foreground: theme.orange,
    },
  },
  // PHP Superglobals ($_SERVER, $_POST, $_GET)
  {
    name: "PHP Superglobals",
    scope: [
      "variable.other.global.php",
      "variable.other.global.safer.php",
      "support.variable.php",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.red,
    },
  },
  // PHP Operators (->, ::, =>, =, ===, &&)
  {
    name: "PHP Arrows and Access Operators",
    scope: [
      "keyword.operator.class.php",
      "keyword.operator.key.php",
      "punctuation.separator.inheritance.php",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.magenta,
    },
  },
  {
    name: "PHP Operators",
    scope: [
      "keyword.operator.assignment.php",
      "keyword.operator.comparison.php",
      "keyword.operator.logical.php",
      "keyword.operator.arithmetic.php",
      "keyword.operator.string.php",
    ],
    settings: {
      foreground: theme.magenta,
    },
  },
  // PHP Constants & Booleans
  {
    name: "PHP Constants",
    scope: [
      "constant.language.php",
      "constant.other.php",
      "constant.other.class.php",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.purple,
    },
  },
  // PHP Attributes & PHPDoc Tags
  {
    name: "PHP Attributes and PHPDoc",
    scope: [
      "meta.attribute.php",
      "storage.type.class.phpdoc",
      "keyword.other.phpdoc.php",
    ],
    settings: {
      fontStyle: "italic",
      foreground: theme.orange,
    },
  },
];

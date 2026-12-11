const theme = require("../../theme");

module.exports = [
  // Rust Attributes (#[derive(Debug)], #![allow(...)])
  {
    name: "Rust Attributes",
    scope: [
      "meta.attribute.rust",
      "punctuation.brackets.attribute.rust",
      "punctuation.definition.attribute.rust",
    ],
    settings: {
      fontStyle: "italic",
      foreground: theme.orange,
    },
  },
  // Rust Control Flow & Keywords (if, else, match, loop, for, return, async, await, where, use)
  {
    name: "Rust Control Keywords",
    scope: [
      "keyword.control.rust",
      "keyword.other.rust",
      "keyword.other.crate.rust",
      "keyword.other.fn.rust",
    ],
    settings: {
      fontStyle: "italic bold",
      foreground: theme.magenta,
    },
  },
  // Rust Storage Types (fn, let, struct, enum, trait, impl, type, const, static)
  {
    name: "Rust Storage Types",
    scope: [
      "storage.type.rust",
      "keyword.declaration.function.rust",
      "keyword.declaration.struct.rust",
      "keyword.declaration.enum.rust",
      "keyword.declaration.trait.rust",
      "keyword.declaration.type.rust",
      "keyword.declaration.impl.rust",
    ],
    settings: {
      fontStyle: "italic bold",
      foreground: theme.cyan,
    },
  },
  // Rust Modifiers (pub, mut, unsafe)
  {
    name: "Rust Storage Modifiers",
    scope: [
      "storage.modifier.rust",
      "storage.modifier.mut.rust",
      "keyword.other.unsafe.rust",
    ],
    settings: {
      fontStyle: "italic bold",
      foreground: theme.red,
    },
  },
  // Rust Lifetimes ('a, 'static)
  {
    name: "Rust Lifetimes",
    scope: [
      "entity.name.type.lifetime.rust",
      "storage.modifier.lifetime.rust",
      "punctuation.definition.lifetime.rust",
    ],
    settings: {
      fontStyle: "italic bold",
      foreground: theme.orange,
    },
  },
  // Rust Structs, Enums, Traits & Types
  {
    name: "Rust Types, Structs, Enums, Traits",
    scope: [
      "entity.name.type.struct.rust",
      "entity.name.type.enum.rust",
      "entity.name.type.trait.rust",
      "entity.name.type.declaration.rust",
      "entity.name.type.rust",
      "support.type.rust",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.purple,
    },
  },
  // Rust Primitive Types (str, i32, u64, usize, bool)
  {
    name: "Rust Primitive Types",
    scope: [
      "entity.name.type.numeric.rust",
      "entity.name.type.primitive.rust",
      "storage.type.primitive.rust",
    ],
    settings: {
      fontStyle: "italic",
      foreground: theme.cyan,
    },
  },
  // Rust Function Declarations
  {
    name: "Rust Function Declarations",
    scope: [
      "entity.name.function.rust",
      "entity.name.function.definition.rust",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.green,
    },
  },
  // Rust Function Calls
  {
    name: "Rust Function Calls",
    scope: [
      "meta.function.call.rust entity.name.function.rust",
      "support.function.rust",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.blue,
    },
  },
  // Rust Macros (println!, vec!, format!, panic!)
  {
    name: "Rust Macros",
    scope: [
      "entity.name.function.macro.rust",
      "entity.name.function.macro.rules.rust",
      "support.macro.rust",
    ],
    settings: {
      fontStyle: "italic bold",
      foreground: theme.primary,
    },
  },
  // Rust self / Self / super
  {
    name: "Rust self and Self",
    scope: [
      "variable.language.self.rust",
      "variable.language.super.rust",
      "entity.name.type.self.rust",
    ],
    settings: {
      fontStyle: "italic bold",
      foreground: theme.red,
    },
  },
  // Rust Function Parameters
  {
    name: "Rust Parameters",
    scope: ["variable.parameter.rust"],
    settings: {
      fontStyle: "italic",
      foreground: theme.orange,
    },
  },
  // Rust Struct Fields & Properties
  {
    name: "Rust Struct Fields",
    scope: [
      "variable.other.member.rust",
      "variable.other.property.rust",
    ],
    settings: {
      fontStyle: "italic",
      foreground: theme.green,
    },
  },
  // Rust Namespaces & Modules
  {
    name: "Rust Modules and Namespaces",
    scope: [
      "entity.name.namespace.rust",
      "entity.name.module.rust",
    ],
    settings: {
      fontStyle: "italic",
      foreground: theme.blue,
    },
  },
  // Rust Operators (->, =>, ::, &, ?, ..)
  {
    name: "Rust Special Operators",
    scope: [
      "keyword.operator.arrow.skinny.rust",
      "keyword.operator.arrow.fat.rust",
      "keyword.operator.namespace.rust",
      "keyword.operator.borrow.and.rust",
      "keyword.operator.question.rust",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.magenta,
    },
  },
  {
    name: "Rust Operators",
    scope: ["keyword.operator.rust"],
    settings: {
      foreground: theme.magenta,
    },
  },
  // Rust String Format Placeholders ({}, {:?})
  {
    name: "Rust Format Placeholders",
    scope: [
      "constant.other.placeholder.rust",
      "meta.interpolation.rust",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.primary,
    },
  },
  // Rust Constants & Booleans
  {
    name: "Rust Constants and Booleans",
    scope: [
      "constant.language.bool.rust",
      "constant.numeric.rust",
      "constant.other.caps.rust",
    ],
    settings: {
      fontStyle: "bold",
      foreground: theme.purple,
    },
  },
];

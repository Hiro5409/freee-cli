import { expect, test } from "bun:test";

import { commandGroup } from "./command-group.ts";

test("a command group named after an Object property has no sub-command of its own name", () => {
  expect(() => commandGroup("constructor", "Constructors", {})).not.toThrow();
});

test("a command group rejects a sub-command that shares its name", () => {
  const child = commandGroup("invoice", "Invoices", {});
  expect(() => commandGroup("invoice", "Invoice API", { invoice: child })).toThrow(
    "invoice has a sub-command with its own name",
  );
});

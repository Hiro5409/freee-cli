import { define, type SubCommandable } from "gunshi";

import { CliError } from "./errors.ts";

export function requireSubcommand(): never {
  throw new CliError("A subcommand is required.", {
    code: "INVALID_INPUT",
    why: "This command only groups subcommands.",
  });
}

export function commandGroup(
  name: string,
  description: string,
  subCommands: Record<string, SubCommandable>,
) {
  if (Object.hasOwn(subCommands, name)) {
    throw new Error(`Command group ${name} has a sub-command with its own name`);
  }
  return define({ name, description, subCommands, run: requireSubcommand });
}

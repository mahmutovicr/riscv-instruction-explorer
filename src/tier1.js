import Table from "cli-table3";
import chalk from "chalk";
import {
  loadInstrDict,
  groupByExtension,
  findMultiExtensionInstructions,
} from "./parser.js";

export function runTier1() {
  console.log(chalk.bold.cyan("\n========================================"));
  console.log(chalk.bold.cyan("   TIER 1 — INSTRUCTION SET PARSING"));
  console.log(chalk.bold.cyan("========================================\n"));

  const instrDict = loadInstrDict();
  const extensionMap = groupByExtension(instrDict);

  const table = new Table({
    head: [
      chalk.bold("Extension"),
      chalk.bold("Instruction Count"),
      chalk.bold("Example Mnemonic"),
    ],
    style: { head: ["cyan"] },
  });

  const sortedExtensions = [...extensionMap.entries()].sort((a, b) =>
    a[0].localeCompare(b[0])
  );

  for (const [ext, instructions] of sortedExtensions) {
    const example = instructions[0]?.mnemonic ?? "N/A";
    table.push([ext, instructions.length, example]);
  }

  console.log(table.toString());
  console.log(chalk.green(`\nTotal extensions: ${extensionMap.size}`));
  console.log(
    chalk.green(`Total instructions: ${Object.keys(instrDict).length}`)
  );

  console.log(chalk.bold.yellow("\n----------------------------------------"));
  console.log(chalk.bold.yellow("  Instructions belonging to multiple extensions:"));
  console.log(chalk.bold.yellow("----------------------------------------\n"));

  const multiExt = findMultiExtensionInstructions(instrDict);

  if (multiExt.length === 0) {
    console.log(chalk.gray("  None found.\n"));
  } else {
    for (const item of multiExt) {
      console.log(
        chalk.white(`  ${item.mnemonic}`) +
        chalk.gray(` → `) +
        chalk.yellow(item.extensions.join(", "))
      );
    }
    console.log(chalk.green(`\nTotal: ${multiExt.length} instructions\n`));
  }

  return { extensionMap, instrDict };
}
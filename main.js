import chalk from "chalk";
import { runTier1 } from "./src/tier1.js";
import { runCrossReference } from "./src/crossref.js";
import { runGraph } from "./src/graph.js";

async function main() {
  console.log(chalk.bold.magenta("\n╔════════════════════════════════════╗"));
  console.log(chalk.bold.magenta("║   RISC-V INSTRUCTION SET EXPLORER  ║"));
  console.log(chalk.bold.magenta("╚════════════════════════════════════╝\n"));

  try {
    const { extensionMap, instrDict } = runTier1();
    await runCrossReference(extensionMap);
    runGraph(instrDict);
    console.log(chalk.bold.green("✓ Program completed successfully!\n"));
  } catch (err) {
    console.error(chalk.red(`\n✗ Error: ${err.message}\n`));
    process.exit(1);
  }
}

main();
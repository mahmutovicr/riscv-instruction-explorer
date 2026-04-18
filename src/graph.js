import chalk from "chalk";
import { findMultiExtensionInstructions } from "./parser.js";

function buildAdjacencyGraph(instrDict) {
  const graph = new Map();
  const multiExt = findMultiExtensionInstructions(instrDict);

  for (const { mnemonic, extensions } of multiExt) {
    for (let i = 0; i < extensions.length; i++) {
      for (let j = i + 1; j < extensions.length; j++) {
        const extA = extensions[i];
        const extB = extensions[j];

        if (!graph.has(extA)) graph.set(extA, new Set());
        if (!graph.has(extB)) graph.set(extB, new Set());

        graph.get(extA).add({ ext: extB, mnemonic });
        graph.get(extB).add({ ext: extA, mnemonic });
      }
    }
  }

  return graph;
}

export function runGraph(instrDict) {
  console.log(chalk.bold.cyan("\n========================================"));
  console.log(chalk.bold.cyan("   TIER 3 — EXTENSION SHARING GRAPH"));
  console.log(chalk.bold.cyan("========================================\n"));

  const graph = buildAdjacencyGraph(instrDict);

  if (graph.size === 0) {
    console.log(chalk.gray("  No shared instructions found.\n"));
    return;
  }

  const sorted = [...graph.entries()].sort((a, b) =>
    a[0].localeCompare(b[0])
  );

  for (const [ext, connections] of sorted) {
    console.log(chalk.bold.white(`  ${ext}`));

    const uniqueConns = [...connections].reduce((acc, curr) => {
      if (!acc.find((c) => c.ext === curr.ext)) acc.push(curr);
      return acc;
    }, []);

    for (const conn of uniqueConns) {
      console.log(
        chalk.gray(`    └─ `) +
        chalk.yellow(conn.ext) +
        chalk.gray(` (via `) +
        chalk.white(conn.mnemonic) +
        chalk.gray(`)`)
      );
    }
    console.log();
  }

  let totalEdges = 0;
  for (const connections of graph.values()) {
    totalEdges += connections.size;
  }

  console.log(
    chalk.green(`  Graph has ${graph.size} nodes and ${totalEdges / 2} edges.\n`)
  );

  return graph;
}
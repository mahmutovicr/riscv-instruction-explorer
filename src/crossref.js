import fetch from "node-fetch";
import chalk from "chalk";
import { normalize, createNormalizationMap } from "./normalizer.js";

const ISA_MANUAL_API =
  "https://api.github.com/repos/riscv/riscv-isa-manual/contents/src";

async function fetchAdocFileList() {
  console.log(chalk.gray("  Fetching ISA manual file list..."));

  const response = await fetch(ISA_MANUAL_API);

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status}`);
  }

  const files = await response.json();
  return files.filter((f) => f.name.endsWith(".adoc"));
}

async function fetchFileContent(url) {
  const response = await fetch(url);
  if (!response.ok) return "";
  return response.text();
}

function extractExtensionsFromText(text) {
  const found = new Set();

  const patterns = [
    /\b(Zb[a-z]+)\b/g,
    /\b(Zi[a-z]+)\b/g,
    /\b(RV\d+[A-Z])\b/g,
    /\b([A-Z])\s+extension\b/g,
    /\b(Sm[a-z]+)\b/g,
    /\b(Ss[a-z]+)\b/g,
    /\b(Sv[a-z0-9]+)\b/g,
    /\b(Sh[a-z]+)\b/g,
  ];

  for (const pattern of patterns) {
    const matches = text.matchAll(pattern);
    for (const match of matches) {
      found.add(match[1]);
    }
  }

  return [...found];
}

export async function runCrossReference(extensionMap) {
  console.log(chalk.bold.cyan("\n========================================"));
  console.log(chalk.bold.cyan("   TIER 2 — CROSS-REFERENCE ISA MANUAL"));
  console.log(chalk.bold.cyan("========================================\n"));

  const jsonExtensions = [...extensionMap.keys()];
  const jsonNormMap = createNormalizationMap(jsonExtensions);

  console.log(chalk.gray(`  Extensions in JSON: ${jsonExtensions.length}`));

  let adocFiles;
  try {
    adocFiles = await fetchAdocFileList();
    console.log(chalk.gray(`  Found .adoc files: ${adocFiles.length}`));
  } catch (err) {
    console.log(chalk.red(`  Error fetching files: ${err.message}`));
    return;
  }

  const manualExtensionsRaw = new Set();

  for (const file of adocFiles) {
    process.stdout.write(chalk.gray(`  Scanning: ${file.name}...\r`));
    const content = await fetchFileContent(file.download_url);
    const found = extractExtensionsFromText(content);
    for (const ext of found) {
      manualExtensionsRaw.add(ext);
    }
  }

  console.log(
    chalk.gray(`\n  Extensions found in manual: ${manualExtensionsRaw.size}`)
  );

  const manualNormMap = createNormalizationMap([...manualExtensionsRaw]);

  const jsonKeys = new Set(jsonNormMap.keys());
  const manualKeys = new Set(manualNormMap.keys());

  const matched = [...jsonKeys].filter((k) => manualKeys.has(k));
  const jsonOnly = [...jsonKeys].filter((k) => !manualKeys.has(k));
  const manualOnly = [...manualKeys].filter((k) => !jsonKeys.has(k));

  console.log(chalk.bold.yellow("\n----------------------------------------"));
  console.log(chalk.bold.yellow("  CROSS-REFERENCE RESULTS:"));
  console.log(chalk.bold.yellow("----------------------------------------\n"));

  console.log(chalk.green(`  ✓ Matched: ${matched.length}`));
  console.log(chalk.red(`  ✗ JSON only: ${jsonOnly.length}`));
  console.log(chalk.blue(`  ✗ Manual only: ${manualOnly.length}`));

  if (jsonOnly.length > 0) {
    console.log(chalk.bold("\n  Only in JSON:"));
    for (const ext of jsonOnly) {
      console.log(chalk.red(`    - ${jsonNormMap.get(ext)} (${ext})`));
    }
  }

  if (manualOnly.length > 0) {
    console.log(chalk.bold("\n  Only in manual:"));
    for (const ext of manualOnly) {
      console.log(chalk.blue(`    - ${manualNormMap.get(ext)} (${ext})`));
    }
  }

  console.log(
    chalk.bold.green(
      `\n  SUMMARY: ${matched.length} matched, ${jsonOnly.length} in JSON only, ${manualOnly.length} in manual only\n`
    )
  );

  return { matched, jsonOnly, manualOnly, jsonNormMap, manualNormMap };
}
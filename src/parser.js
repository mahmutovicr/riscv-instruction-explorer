import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export function loadInstrDict() {
  const filePath = join(__dirname, "../data/instr_dict.json");
  const raw = readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}

export function groupByExtension(instrDict) {
  const extensionMap = new Map();

  for (const [mnemonic, data] of Object.entries(instrDict)) {
    const extensions = data.extension ?? [];

    for (const ext of extensions) {
      if (!extensionMap.has(ext)) {
        extensionMap.set(ext, []);
      }
      extensionMap.get(ext).push({
        mnemonic: mnemonic.toUpperCase(),
        data,
      });
    }
  }

  return extensionMap;
}

export function findMultiExtensionInstructions(instrDict) {
  const multiExt = [];

  for (const [mnemonic, data] of Object.entries(instrDict)) {
    const extensions = data.extension ?? [];

    if (extensions.length > 1) {
      multiExt.push({
        mnemonic: mnemonic.toUpperCase(),
        extensions,
      });
    }
  }

  return multiExt;
}
import {
  groupByExtension,
  findMultiExtensionInstructions,
} from "../src/parser.js";

const mockInstrDict = {
  add: { extension: ["rv_i"], bits: [] },
  mul: { extension: ["rv_m"], bits: [] },
  sh1add: { extension: ["rv_zba"], bits: [] },
  shared_instr: { extension: ["rv_zba", "rv_b"], bits: [] },
  no_ext: { bits: [] },
};

describe("groupByExtension", () => {
  test("groups instructions correctly by extension", () => {
    const result = groupByExtension(mockInstrDict);
    expect(result.has("rv_i")).toBe(true);
    expect(result.get("rv_i")).toHaveLength(1);
    expect(result.get("rv_i")[0].mnemonic).toBe("ADD");
  });

  test("adds instruction to multiple extensions if it has multiple tags", () => {
    const result = groupByExtension(mockInstrDict);
    expect(result.get("rv_zba")).toHaveLength(2);
    expect(result.get("rv_b")).toHaveLength(1);
  });

  test("skips instructions without extension field", () => {
    const result = groupByExtension(mockInstrDict);
    const allInstructions = [...result.values()].flat();
    const noExt = allInstructions.find((i) => i.mnemonic === "NO_EXT");
    expect(noExt).toBeUndefined();
  });
});

describe("findMultiExtensionInstructions", () => {
  test("finds instructions with multiple extensions", () => {
    const result = findMultiExtensionInstructions(mockInstrDict);
    expect(result).toHaveLength(1);
    expect(result[0].mnemonic).toBe("SHARED_INSTR");
    expect(result[0].extensions).toContain("rv_zba");
    expect(result[0].extensions).toContain("rv_b");
  });

  test("returns empty array when no multi-extension instructions exist", () => {
    const simple = { add: { extension: ["rv_i"], bits: [] } };
    const result = findMultiExtensionInstructions(simple);
    expect(result).toHaveLength(0);
  });
});
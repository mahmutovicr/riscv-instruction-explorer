import {
  normalize,
  normalizeList,
  createNormalizationMap,
} from "../src/normalizer.js";

describe("normalize", () => {
  test("removes rv_ prefix", () => {
    expect(normalize("rv_zba")).toBe("zba");
    expect(normalize("rv_i")).toBe("i");
    expect(normalize("rv_m")).toBe("m");
  });

  test("converts to lowercase", () => {
    expect(normalize("Zba")).toBe("zba");
    expect(normalize("ZBA")).toBe("zba");
    expect(normalize("M")).toBe("m");
  });

  test("removes rv32/rv64 prefix", () => {
    expect(normalize("rv32i")).toBe("i");
    expect(normalize("rv64g")).toBe("g");
  });

  test("returns empty string for invalid input", () => {
    expect(normalize("")).toBe("");
    expect(normalize(null)).toBe("");
    expect(normalize(undefined)).toBe("");
  });

  test("does not change already normalized names", () => {
    expect(normalize("zba")).toBe("zba");
    expect(normalize("zicsr")).toBe("zicsr");
  });
});

describe("normalizeList", () => {
  test("normalizes a list of extensions", () => {
    const result = normalizeList(["rv_zba", "Zbb", "RV32I"]);
    expect(result).toEqual(["zba", "zbb", "i"]);
  });

  test("filters out empty results", () => {
    const result = normalizeList(["rv_zba", "", null]);
    expect(result).not.toContain("");
  });
});

describe("createNormalizationMap", () => {
  test("creates map from normalized to original names", () => {
    const map = createNormalizationMap(["rv_zba", "Zbb"]);
    expect(map.get("zba")).toBe("rv_zba");
    expect(map.get("zbb")).toBe("Zbb");
  });
});
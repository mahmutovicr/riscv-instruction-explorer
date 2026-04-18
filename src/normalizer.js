export function normalize(extName) {
  if (!extName || typeof extName !== "string") return "";

  return extName
    .toLowerCase()
    .replace(/^rv_/, "")
    .replace(/^rv\d*/, "")
    .replace(/[^a-z0-9]/g, "")
    .trim();
}

export function normalizeList(extNames) {
  return extNames.map(normalize).filter(Boolean);
}

export function createNormalizationMap(extNames) {
  const map = new Map();
  for (const ext of extNames) {
    const normalized = normalize(ext);
    if (normalized && !map.has(normalized)) {
      map.set(normalized, ext);
    }
  }
  return map;
}
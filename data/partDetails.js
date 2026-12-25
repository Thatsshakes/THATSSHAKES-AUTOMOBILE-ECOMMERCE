import { PARTS } from "./parts";

// SAMPLE extra details. Parts without an entry here use the defaults below.
const EXTRA = {
  "BP-2041": {
    rating: 4.8,
    reviews: 126,
    specs: [
      ["Position", "Front axle"],
      ["Width / Height", "155 mm / 65 mm"],
      ["Material", "Low-metallic ceramic"],
      ["Wear sensor", "Included"],
    ],
  },
};

export function getPart(partNumber) {
  const base = PARTS.find((p) => p.partNumber === partNumber);
  if (!base) return null;

  const extra = EXTRA[partNumber] || {};
  const units = base.stock === "Out of stock" ? 0 : base.stock === "Low stock" ? 3 : 14;

  return {
    ...base,
    rating: 0,
    reviews: 0,
    units,
    ...extra,
    specs: [
      ...(extra.specs || []),
      ["Brand", base.brand],
      ["Part number", base.partNumber],
      ["Condition", "New"],
      ["Warranty", "12 months"],
    ],
  };
}

// Other parts to show at the bottom: same brand first
export function getRelated(part, count = 4) {
  return PARTS.filter((p) => p.partNumber !== part.partNumber)
    .sort((a, b) => Number(b.brand === part.brand) - Number(a.brand === part.brand))
    .slice(0, count);
}

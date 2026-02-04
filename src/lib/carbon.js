// src/lib/carbon.js
export function carbonScore(value) {
  const v = Number(value) || 0;
  const score = 100 - Math.min((v / 0.5), 100);
  return Math.max(0, Math.min(100, Math.round(score)));
}

export function averageCarbon(entries = []) {
  const carbonEntries = entries.filter(e => e.type === "carbon" && !isNaN(Number(e.value)));
  if (carbonEntries.length === 0) return 0;
  const total = carbonEntries.reduce((s, e) => s + Number(e.value), 0);
  return total / carbonEntries.length;
}

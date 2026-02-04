// src/lib/globalIndex.js
export function globalIndex(moodScore = 50, carbonScore = 50) {
  const idx = Math.round((moodScore * 0.6) + (carbonScore * 0.4));
  return Math.max(0, Math.min(100, idx));
}

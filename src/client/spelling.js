/** How many single-letter changes turn one word into the other. Gives up at 9 when lengths differ by more than one. */
export function edits(a, b) {
  if (Math.abs(a.length - b.length) > 1) return 9;
  const row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    let diagonal = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const above = row[j];
      row[j] = Math.min(above + 1, row[j - 1] + 1, diagonal + (a[i - 1] !== b[j - 1]));
      diagonal = above;
    }
  }
  return row[b.length];
}

/** True for a likely typo: one letter off, or the same letters in another order. */
export const isTypo = (a, b) =>
  a.length > 3 &&
  (edits(a, b) < 2 || (a.length === b.length && [...a].sort().join() === [...b].sort().join()));

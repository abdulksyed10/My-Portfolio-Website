/** Three points for the exact place, one for a podium driver in the wrong place. */
export const scorePicks = (picks, podium) =>
  picks.map((driver, place) => (podium[place] === driver ? 3 : podium.includes(driver) ? 1 : 0));

export const sum = (points) => points.reduce((a, b) => a + b, 0);

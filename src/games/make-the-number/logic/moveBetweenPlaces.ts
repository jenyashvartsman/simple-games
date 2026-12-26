/** Moves a Number or Sign to a Place. What was there goes to the Place the moved one leaves. */
export function moveBetweenPlaces<T>(
  places: readonly (T | null)[],
  moved: T,
  fromIndex: number | null,
  toIndex: number | null,
): (T | null)[] {
  const inTheWay = toIndex === null ? null : places[toIndex];
  return places.map((place, index) => {
    if (index === toIndex) return moved;
    return index === fromIndex ? inTheWay : place;
  });
}

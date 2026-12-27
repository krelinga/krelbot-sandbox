// Returns how many pages are needed to show every item.
// Both arguments are positive integers.
export function pageCount(items, itemsPerPage) {
  return Math.floor(items / itemsPerPage);
}

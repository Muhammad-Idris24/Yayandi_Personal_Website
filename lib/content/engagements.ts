/** Groups engagements by the last year in their date text, newest year first. */
export function groupByYear<T extends { date: string }>(
  items: T[],
): { year: string; items: T[] }[] {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const year = item.date.match(/\b(?:19|20)\d{2}\b/g)?.at(-1) ?? "";
    groups.set(year, [...(groups.get(year) ?? []), item]);
  }
  return [...groups]
    .map(([year, grouped]) => ({ year, items: grouped }))
    .sort((a, b) => b.year.localeCompare(a.year));
}

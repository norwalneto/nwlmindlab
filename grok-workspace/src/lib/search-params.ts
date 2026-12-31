/** Keep every query value as a string so 15–19 digit Meta/TikTok IDs are not coerced to IEEE numbers. */
export function parseSearch(searchStr: string): Record<string, string> {
  const raw = searchStr.startsWith("?") ? searchStr.slice(1) : searchStr;
  const parsed: Record<string, string> = {};
  for (const [key, value] of new URLSearchParams(raw)) {
    if (!(key in parsed)) parsed[key] = value;
  }
  return parsed;
}

export function stringifySearch(search: Record<string, unknown>): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(search)) {
    if (value == null) continue;
    params.set(key, String(value));
  }
  const query = params.toString();
  return query ? `?${query}` : "";
}

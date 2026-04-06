export function normalizeWord(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

export function normalizeWords(input: string | string[]): string[] {
  const joined = Array.isArray(input) ? input.join("\n") : input;

  const values = joined
    .split(/[\n,]/g)
    .map(normalizeWord)
    .filter(Boolean);

  const unique = new Map<string, string>();

  for (const word of values) {
    const key = word.toLowerCase();
    if (!unique.has(key)) {
      unique.set(key, word);
    }
  }

  return [...unique.values()];
}

export function normalizePlayerName(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}


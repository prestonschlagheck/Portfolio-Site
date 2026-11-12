/* GitHub's public contributions calendar, scraped server-side and refreshed
   hourly, so the total matches what visitors see on the GitHub profile. No
   token needed; if GitHub changes the markup this returns null. Shared by the
   page section and the Open Graph card. */

export const USER = 'prestonschlagheck';

export interface Day {
  date: string;
  level: number;
  label: string;
}

export async function loadContributions(): Promise<{ total: string; days: Day[] } | null> {
  try {
    const res = await fetch(`https://github.com/users/${USER}/contributions`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const html = await res.text();

    const labels = new Map<string, string>();
    for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
      labels.set(m[1], m[2].trim());
    }

    const days: Day[] = [];
    for (const m of html.matchAll(/<td[^>]*>/g)) {
      const tag = m[0];
      const date = tag.match(/data-date="([^"]+)"/)?.[1];
      const level = tag.match(/data-level="(\d)"/)?.[1];
      const id = tag.match(/id="([^"]+)"/)?.[1];
      if (!date || !level) continue;
      days.push({ date, level: Number(level), label: (id && labels.get(id)) || date });
    }
    days.sort((a, b) => a.date.localeCompare(b.date));

    const total = html.match(/([\d,]+)\s+contributions?\s/)?.[1];
    if (!days.length || !total) return null;
    return { total, days };
  } catch {
    return null;
  }
}

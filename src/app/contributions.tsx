/* GitHub's public contributions calendar, scraped server-side and refreshed
   hourly, so the total matches what visitors see on the GitHub profile. No token needed; if GitHub changes the markup this renders nothing. */

const USER = 'prestonschlagheck';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

interface Day {
  date: string;
  level: number;
  label: string;
}

async function load(): Promise<{ total: string; days: Day[] } | null> {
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

export default async function Contributions() {
  const data = await load();
  if (!data) return null;

  const { total, days } = data;
  const firstWeekday = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const weeks = Math.ceil((days.length + firstWeekday) / 7);

  // A month label sits over the first week whose Sunday falls in that month.
  const monthCols: { col: number; name: string }[] = [];
  days.forEach((d, i) => {
    const col = Math.floor((i + firstWeekday) / 7);
    const dt = new Date(`${d.date}T00:00:00Z`);
    if (dt.getUTCDate() <= 7 && dt.getUTCDay() === 0 && col > 0) {
      monthCols.push({ col, name: MONTHS[dt.getUTCMonth()] });
    }
  });

  return (
    <section className="section contrib-section" style={{ '--weeks': weeks } as React.CSSProperties}>
      <div className="contrib-head">
        <a className="section-title" href={`https://github.com/${USER}`} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <span className="contrib-total">{total} contributions in the last year</span>
      </div>

      <div className="contrib">
        <div className="contrib-months" aria-hidden="true">
          {monthCols.map((m) => (
            <span key={m.col} style={{ gridColumnStart: m.col + 1 }}>
              {m.name}
            </span>
          ))}
        </div>
        <div className="contrib-weekdays" aria-hidden="true">
          {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
        <div className="contrib-grid" role="img" aria-label={`${total} GitHub contributions in the last year`}>
          {days.map((d, i) => (
            <span
              key={d.date}
              className={`contrib-day l${d.level}`}
              title={d.label}
              style={i === 0 ? { gridRowStart: firstWeekday + 1 } : undefined}
            />
          ))}
        </div>
      </div>

      <div className="contrib-legend" aria-hidden="true">
        Less
        {[0, 1, 2, 3, 4].map((l) => (
          <span key={l} className={`contrib-day l${l}`} />
        ))}
        More
      </div>
    </section>
  );
}

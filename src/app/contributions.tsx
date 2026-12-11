/* GitHub contributions section; the data loader lives in ./github. Renders
   nothing if GitHub can't be read. */

import { USER, loadContributions } from './github';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// How far each label's first letter starts right of its text box, in em,
// measured in Plus Jakarta Sans. Shifting back by this puts the ink itself,
// not the box, on the left edge of the week's column.
const INK_LEFT: Record<string, number> = {
  Jan: 0.055, Feb: 0.088, Mar: 0.088, Apr: 0.011, May: 0.088, Jun: 0.055,
  Jul: 0.055, Aug: 0.011, Sep: 0.055, Oct: 0.066, Nov: 0.088, Dec: 0.088,
};

export default async function Contributions() {
  const data = await loadContributions();
  if (!data) return null;

  const { total, days } = data;
  const firstWeekday = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const weeks = Math.ceil((days.length + firstWeekday) / 7);
  // Phones show only the most recent weeks so the squares stay readable.
  const PHONE_WEEKS = 39;
  const phoneStart = weeks - PHONE_WEEKS;
  // A label needs about three columns; any closer to the end, it's right-aligned.
  const END_COLS = 3;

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
    <section className="section contrib-section" style={{ '--weeks': weeks, '--phone-weeks': PHONE_WEEKS } as React.CSSProperties}>
      <div className="contrib-head">
        <a className="section-title" href={`https://github.com/${USER}`} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <span className="contrib-total">{total} contributions in the last year</span>
      </div>

      <div className="contrib">
        <div className="contrib-months" aria-hidden="true">
          {monthCols.map((m) => {
            const end = weeks - m.col < END_COLS;
            return (
              <span
                key={m.col}
                className={[m.col < phoneStart && 'contrib-early', end && 'contrib-end'].filter(Boolean).join(' ') || undefined}
                style={
                  {
                    '--col': m.col + 1,
                    '--phone-col': m.col - phoneStart + 1,
                    translate: end ? undefined : `${-INK_LEFT[m.name]}em 0`,
                  } as React.CSSProperties
                }
              >
                {m.name}
              </span>
            );
          })}
        </div>
        <div className="contrib-grid" role="img" aria-label={`${total} GitHub contributions in the last year`}>
          {days.map((d, i) => (
            <span
              key={d.date}
              className={`contrib-day l${d.level}${Math.floor((i + firstWeekday) / 7) < phoneStart ? ' contrib-early' : ''}`}
              title={d.label}
              style={i === 0 ? { gridRowStart: firstWeekday + 1 } : undefined}
            />
          ))}
        </div>
      </div>

      <div className="contrib-legend" aria-hidden="true">
        <span className="contrib-legend-label">Less</span>
        {[0, 1, 2, 3, 4].map((l) => (
          <span key={l} className={`contrib-day l${l}`} />
        ))}
        <span className="contrib-legend-label">More</span>
      </div>
    </section>
  );
}

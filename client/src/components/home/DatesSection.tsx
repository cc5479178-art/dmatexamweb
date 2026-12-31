import { MapPin } from 'lucide-react';
import { CENTRES, TEST_DATES, OFFICIAL_LINKS, LAST_CHECKED, formatDate, type TestDate } from '../../data/exam';

function icsStamp(): string {
  return new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
}

function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10).replaceAll('-', '');
}

function downloadIcs(d: TestDate) {
  const dt = d.testDate.replaceAll('-', '');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Abroad Aspirants Consultancy//dMAT Prep//EN',
    'BEGIN:VEVENT',
    `UID:dmat-${dt}@abroadaspirants.in`,
    `DTSTAMP:${icsStamp()}`,
    `DTSTART;VALUE=DATE:${dt}`,
    `DTEND;VALUE=DATE:${addDays(d.testDate, 1)}`,
    'SUMMARY:dMAT exam (India)',
    `DESCRIPTION:Digital Master Test at an authorised centre. Registration deadline ${formatDate(d.registerBy)}. Register on the g.a.s.t. portal: ${OFFICIAL_LINKS.registration}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `dmat-${dt}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

export function DatesSection() {
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <caption className="sr-only">2027 dMAT test dates in India</caption>
          <thead>
            <tr className="border-b-2 border-ink text-left">
              <th scope="col" className="p-3">Test date</th>
              <th scope="col" className="p-3">Register by</th>
              <th scope="col" className="p-3">Results</th>
              <th scope="col" className="p-3">Calendar</th>
            </tr>
          </thead>
          <tbody>
            {TEST_DATES.map((d) => (
              <tr key={d.testDate} className="border-b border-line">
                <td className="p-3 font-bold">{formatDate(d.testDate)}</td>
                <td className="p-3">{formatDate(d.registerBy)}</td>
                <td className="p-3">{formatDate(d.results)}</td>
                <td className="p-3">
                  <button onClick={() => downloadIcs(d)} className="btn-secondary !min-h-10 !px-4 !text-sm">
                    Add to calendar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-ink-soft">
        Registration happens only on the{' '}
        <a href={OFFICIAL_LINKS.registration} target="_blank" rel="noopener noreferrer" className="link">g.a.s.t. portal ↗</a>.
        Checked against d-mat.de on {LAST_CHECKED}.
      </p>
      <h3 className="mt-10 font-heading text-xl font-bold">Test centres in India</h3>
      <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {CENTRES.map((city) => (
          <li key={city} className="flex items-center gap-2 rounded-control bg-mist px-3 py-2 text-sm font-medium">
            <MapPin size={16} strokeWidth={1.75} className="shrink-0 text-spruce" aria-hidden="true" />
            {city}
          </li>
        ))}
      </ul>
    </div>
  );
}

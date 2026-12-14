import { useMemo, useState } from 'react';
import { useOpenings } from '../../context/OpeningsContext';
import { getSampleCalendarEvents } from '../../data/calendarSamples';
import { getCalendarEvents } from '../../utils/openings';
import { getLocalDate } from '../../utils/studentPlacement';
export default function PlacementCalendar({ applications, companies }) {
  const { openings, status, error, refresh } = useOpenings();
  const [month, setMonth] = useState(() => getLocalDate().slice(0, 7));
  const [type, setType] = useState('All');
  const [showSamples, setShowSamples] = useState(true);
  const events = useMemo(() => {
    const saved = getCalendarEvents(openings, applications, companies);
    const samples = showSamples ? getSampleCalendarEvents(companies, month) : [];
    return [...saved, ...samples].sort((a, b) => a.date.localeCompare(b.date));
  }, [openings, applications, companies, month, showSamples]);
  const visible = events.filter(event => event.date.startsWith(month) && (type === 'All' || event.type === type));
  const [year, number] = month.split('-').map(Number);
  const first = new Date(year, number - 1, 1).getDay();
  const count = new Date(year, number, 0).getDate();
  function move(amount) { const date = new Date(year, number - 1 + amount, 1); setMonth(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`); }
  return <section className="student-card" id="placement-calendar"><h3>Placement calendar</h3><p>Campus openings and your active application dates, together. Dates are shown in local calendar time.</p>
    {status === 'loading' && <p role="status">Loading campus events…</p>}
    {error && <p role="alert">Published events are temporarily unavailable. The calendar still shows your saved dates and enabled preview events. <button onClick={refresh}>Retry calendar</button></p>}
    <div className="student-actions"><button aria-label="Previous month" onClick={() => move(-1)}>←</button><label>Month <input aria-label="Calendar month" type="month" value={month} onChange={event => event.target.value && setMonth(event.target.value)} /></label><button aria-label="Next month" onClick={() => move(1)}>→</button><button onClick={() => setMonth(getLocalDate().slice(0, 7))}>Today</button><label>Event type <select value={type} onChange={event => setType(event.target.value)}>{['All', 'Drive', 'Assessment', 'Interview', 'Deadline'].map(type => <option key={type}>{type}</option>)}</select></label></div>
    <label className="student-actions"><input type="checkbox" checked={showSamples} onChange={event => setShowSamples(event.target.checked)} /> Show preview events</label>
    <div className="placement-calendar-grid" aria-label="Month overview">
      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <strong key={day}>{day}</strong>)}
      {Array.from({ length: first }, (_, index) => <div key={`empty-${index}`} />)}
      {Array.from({ length: count }, (_, index) => { const date = `${month}-${String(index + 1).padStart(2, '0')}`; const daily = visible.filter(event => event.date === date); return <div className="calendar-day" key={date} aria-current={date === getLocalDate() ? 'date' : undefined}><time dateTime={date}>{index + 1}</time>{daily.map(event => <span key={event.id} title={`${event.type}: ${event.title}`}>{event.type}<small>{event.title}</small></span>)}</div>; })}
    </div>
    <h4>This month · {visible.length} events</h4>
    {!visible.length && <p>No events this month. Add application dates or publish a campus opening.</p>}
    <ul className="student-list">{visible.map(event => <li key={event.id}><strong>{event.date} · {event.type}</strong><p>{event.title} · {event.source}</p></li>)}</ul>
  </section>;
}

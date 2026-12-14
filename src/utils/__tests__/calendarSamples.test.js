import { describe, expect, it } from 'vitest';
import { getSampleCalendarEvents } from '../../data/calendarSamples';
describe('Sample calendar schedules', () => {
  it('provides all four event types for each campus company with valid February dates', () => {
    const companies = Array.from({ length: 8 }, (_, id) => ({ id, name: `Company ${id}` }));
    const events = getSampleCalendarEvents(companies, '2027-02');
    expect(events).toHaveLength(24);
    expect(new Set(events.map(event => event.type)).size).toBe(4);
    expect(new Set(events.map(event => event.id)).size).toBe(24);
    events.forEach(event => expect(new Date(event.date).toISOString().slice(0, 10)).toBe(event.date));
    expect(getSampleCalendarEvents([{ id: 'other', name: 'Other campus' }], '2026-12')[0].title).toContain('Other campus');
  });
});

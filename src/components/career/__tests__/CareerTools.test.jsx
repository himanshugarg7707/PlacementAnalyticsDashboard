import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { createPortalStore } from '../../../store';
import { validateOpening, getCalendarEvents } from '../../../utils/openings';
import { OpeningsProvider } from '../../../context/OpeningsContext';
import RecruiterDashboard from '../RecruiterDashboard';
import ResumeBuilder from '../ResumeBuilder';
const opening = { id: '1', company: 'Example', role: 'Engineer', branches: 'CSE', minCgpa: 7, status: 'Open', deadline: '2026-12-20', interviewDate: '2026-12-24' };
afterEach(() => { vi.unstubAllGlobals(); localStorage.clear(); });
describe('Career workflows', () => {
  it('validates CGPA, required data, invalid dates and interview order', () => {
    expect(validateOpening(opening)).toBe('');
    expect(validateOpening({ ...opening, minCgpa: 11 })).toMatch(/CGPA/);
    expect(validateOpening({ ...opening, company: ' ' })).toMatch(/required/);
    expect(validateOpening({ ...opening, deadline: '2026-02-30' })).toMatch(/valid dates/);
    expect(validateOpening({ ...opening, assessmentDate: '2026-12-25' })).toMatch(/before/);
  });
  it('combines active applications and openings without closed events', () => {
    const events = getCalendarEvents([opening, { ...opening, id: '2', status: 'Closed' }], [{ id: 'a', companyId: 5, stage: 'Interview', interviewDate: '2026-12-22' }], [{ id: 5, name: 'Student company' }]);
    expect(events).toHaveLength(3);
    expect(events[1].title).toContain('Student company');
    expect(events.map(item => item.date)).toEqual(['2026-12-20', '2026-12-22', '2026-12-24']);
  });
  it('saves and reloads a resume per account', () => {
    const { unmount } = render(<ResumeBuilder account="student-a" />);
    fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'Student A' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'a@example.com' } });
    fireEvent.click(screen.getByText('Save resume'));
    unmount();
    const view = render(<ResumeBuilder account="student-a" />);
    expect(screen.getByLabelText('Full name')).toHaveValue('Student A');
    view.unmount(); render(<ResumeBuilder account="student-b" />);
    expect(screen.getByLabelText('Full name')).toHaveValue('');
  });
  it('requests the selected campus and displays API errors with retry', async () => {
    const fetch = vi.fn().mockRejectedValue(new Error('Offline'));
    vi.stubGlobal('fetch', fetch);
    render(
      <Provider store={createPortalStore()}>
        <OpeningsProvider campusId="chitkara-punjab">
          <RecruiterDashboard />
        </OpeningsProvider>
      </Provider>
    );
    expect(await screen.findByRole('alert')).toHaveTextContent('Offline');
    expect(fetch.mock.calls[0][0]).toBe('/api/openings?campus=chitkara-punjab');
    fireEvent.click(screen.getByText('Retry openings'));
    await waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));
  });
});

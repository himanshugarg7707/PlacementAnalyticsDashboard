import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import { canManageOpenings } from '../../../utils/access';
const session = vi.hoisted(() => ({ user: null }));
vi.mock('../../../context/PortalContext', () => ({ usePortal: () => ({ authUser: session.user, college: { id: 'test', shortName: 'Test campus' } }) }));
import RecruiterAdminPage from '../RecruiterAdminPage';
function renderRoute() {
  return render(<MemoryRouter initialEntries={['/admin']}><Routes><Route path="/admin" element={<RecruiterAdminPage />} /><Route path="/portal/student-tools" element={<h1>Student tools</h1>} /></Routes></MemoryRouter>);
}
describe('Management access', () => {
  it.each([null, { role: 'Student' }, { role: 'unknown' }])('redirects unauthorized users without rendering admin fields', user => {
    session.user = user; renderRoute();
    expect(screen.getByText('Student tools')).toBeInTheDocument();
    expect(screen.queryByLabelText('Access key')).not.toBeInTheDocument();
    expect(screen.queryByText('Publish opening')).not.toBeInTheDocument();
  });
  it.each(['Recruiter', 'Coordinator', 'admin'])('requires server verification for %s', role => {
    session.user = { role, email: 'staff@example.com' }; renderRoute();
    expect(screen.getByLabelText('Access key')).toBeInTheDocument();
    expect(screen.queryByText('Publish opening')).not.toBeInTheDocument();
  });
  it('handles case consistently and rejects missing roles', () => {
    expect(canManageOpenings({ role: 'RECRUITER' })).toBe(true);
    expect(canManageOpenings({})).toBe(false);
  });
});

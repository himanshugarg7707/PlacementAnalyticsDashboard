import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { usePortal } from '../../context/PortalContext';
import { OpeningsProvider } from '../../context/OpeningsContext';
import { canManageOpenings } from '../../utils/access';
import { requestOpenings } from '../../services/openingsApi';
import RecruiterDashboard from './RecruiterDashboard';
import '../student/StudentTools.css';
import './CareerTools.css';

export default function RecruiterAdminPage() {
  const { authUser, college } = usePortal();
  if (!canManageOpenings(authUser)) return <Navigate to="/portal/student-tools" replace />;
  return <AdminWorkspace key={authUser.email} college={college} />;
}

function AdminWorkspace({ college }) {
  const [key, setKey] = useState('');
  const [verifiedKey, setVerifiedKey] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function unlock(event) {
    event.preventDefault(); setBusy(true); setError('');
    try {
      await requestOpenings('/access', { headers: { Authorization: `Bearer ${key}` } });
      setVerifiedKey(key); setKey('');
    } catch (error) { setError(error.message); }
    finally { setBusy(false); }
  }
  return <div className="student-tools admin-workspace">
    <h2>Recruiter workspace · {college.shortName}</h2>
    {!verifiedKey ? <section className="student-card admin-unlock">
      <h3>Verify management access</h3>
      <p>Enter your administrator-issued access key to manage campus openings.</p>
      <form className="student-form" onSubmit={unlock}>
        <label className="student-wide">Access key<input type="password" required autoComplete="off" value={key} onChange={event => setKey(event.target.value)} /></label>
        <button type="submit" disabled={busy}>{busy ? 'Verifying…' : 'Unlock workspace'}</button>
      </form>
      {error && <p role="alert">{error}</p>}
    </section> : <>
      <div className="student-actions"><button onClick={() => setVerifiedKey('')}>Lock workspace</button></div>
      <OpeningsProvider key={college.id} campusId={college.id}><RecruiterDashboard accessKey={verifiedKey} /></OpeningsProvider>
    </>}
  </div>;
}

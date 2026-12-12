import { useState } from 'react';
import { useOpenings } from '../../context/OpeningsContext';
import { validateOpening } from '../../utils/openings';
const empty = { company: '', role: '', branches: '', minCgpa: '6', deadline: '', driveDate: '', assessmentDate: '', interviewDate: '', status: 'Open', description: '' };
export default function RecruiterDashboard({ accessKey }) {
  const { openings, status, error, refresh, save, remove } = useOpenings();
  const [form, setForm] = useState(empty);
  const key = accessKey;
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const error = validateOpening(form);
    if (error) return setMessage(error);
    setBusy(true); setMessage('');
    try { await save(form, key); setForm(empty); setMessage('Opening saved. The calendar has been updated.'); }
    catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }
  return <section className="student-card" id="recruiter-admin">
    <h3>Recruiter admin dashboard</h3>
    <p>Publish opportunities, set eligibility requirements, and schedule recruitment dates.</p>
    {status === 'loading' && <p role="status">Loading openings…</p>}
    {error && <p role="alert">{error} <button onClick={refresh}>Retry openings</button></p>}
    <form className="student-form recruiter-form" onSubmit={submit}>
      {[['company', 'Company'], ['role', 'Job title'], ['branches', 'Eligible branches (comma separated)']].map(([name, label]) => <label key={name}>{label}<input required maxLength={150} name={name} value={form[name]} onChange={event => setForm({ ...form, [name]: event.target.value })} /></label>)}
      <label>Minimum CGPA<input type="number" min="0" max="10" step="0.1" required value={form.minCgpa} onChange={event => setForm({ ...form, minCgpa: event.target.value })} /></label>
      {[['deadline', 'Application deadline'], ['driveDate', 'Drive date'], ['assessmentDate', 'Assessment date'], ['interviewDate', 'Interview date']].map(([name, label]) => <label key={name}>{label}<input type="date" required={name === 'deadline'} value={form[name]} onChange={event => setForm({ ...form, [name]: event.target.value })} /></label>)}
      <label>Status<select value={form.status} onChange={event => setForm({ ...form, status: event.target.value })}><option>Open</option><option>Closed</option></select></label>
      <label className="student-wide">Description<textarea maxLength={3000} value={form.description} onChange={event => setForm({ ...form, description: event.target.value })} /></label>
      <div className="student-actions"><button disabled={busy} type="submit">{busy ? 'Saving…' : form.id ? 'Update opening' : 'Publish opening'}</button>{form.id && <button type="button" onClick={() => setForm(empty)}>Cancel edit</button>}</div>
    </form>
    <p role="status">{message}</p>
    {status === 'success' && !openings.length && <p>No openings published for this campus yet.</p>}
    <ul className="student-list">{openings.map(item => <li key={item.id}><strong>{item.company} · {item.role}</strong><p>{item.status} · CGPA ≥ {item.minCgpa} · {item.branches} · Apply by {item.deadline}</p><p>{item.description}</p><div className="student-actions"><button disabled={busy} onClick={() => { setForm(item); document.querySelector('#recruiter-admin form input').focus(); }}>Edit opening</button><button disabled={busy || !key} onClick={async () => {
      if (!window.confirm('Delete this opening and its calendar dates?')) return;
      setBusy(true);
      try { await remove(item.id, key); if (form.id === item.id) setForm(empty); setMessage('Opening deleted.'); } catch (error) { setMessage(error.message); } finally { setBusy(false); }
    }}>Delete opening</button></div></li>)}</ul>
  </section>;
}

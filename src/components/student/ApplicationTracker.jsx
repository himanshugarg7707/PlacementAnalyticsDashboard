import { useEffect, useState } from 'react';
import { formatStudentDate, getCompanyRecordLabel, getLocalDate } from '../../utils/studentPlacement';

const stages = ['Applied', 'Assessment', 'Interview', 'Offer', 'Closed'];
const emptyForm = { companyId: '', role: '', stage: 'Applied', applicationDate: '', assessmentDate: '', interviewDate: '', notes: '' };

export default function ApplicationTracker({ companies, applications, onSave }) {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [today, setToday] = useState(getLocalDate);

  useEffect(() => {
    const updateDate = () => setToday(getLocalDate());
    const timer = window.setInterval(updateDate, 60000);
    window.addEventListener('focus', updateDate);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', updateDate);
    };
  }, []);

  const reminders = applications
    .filter((item) => !['Offer', 'Closed'].includes(item.stage))
    .flatMap((item) => [
      { id: item.id, companyId: item.companyId, role: item.role, label: 'Application', date: item.applicationDate },
      { id: item.id, companyId: item.companyId, role: item.role, label: 'Assessment', date: item.assessmentDate },
      { id: item.id, companyId: item.companyId, role: item.role, label: 'Interview', date: item.interviewDate },
    ])
    .filter((item) => item.date)
    .sort((a, b) => a.date.localeCompare(b.date));

  function updateField(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const application = { ...form, role: form.role.trim(), notes: form.notes.trim(), id: editingId || crypto.randomUUID() };
    onSave(editingId
      ? applications.map((item) => item.id === editingId ? application : item)
      : [...applications, application]);
    resetForm();
  }

  function companyName(id) {
    const company = companies.find((record) => String(record.id) === id);
    return company ? getCompanyRecordLabel(company) : 'Unknown company';
  }

  return (
    <section className="student-card" id="student-applications">
      <h3>Application tracker</h3>
      <form className="student-form" onSubmit={handleSubmit}>
        <label>Company<select name="companyId" value={form.companyId} onChange={updateField} required>
          <option value="">Select company</option>
          {companies.map((company) => <option key={company.id} value={company.id}>{getCompanyRecordLabel(company)}</option>)}
        </select></label>
        <label>Role<input name="role" value={form.role} onChange={updateField} maxLength={100} /></label>
        <label>Stage<select name="stage" value={form.stage} onChange={updateField}>
          {stages.map((stage) => <option key={stage}>{stage}</option>)}
        </select></label>
        <label>Application deadline<input name="applicationDate" type="date" value={form.applicationDate} onChange={updateField} /></label>
        <label>Assessment date<input name="assessmentDate" type="date" value={form.assessmentDate} onChange={updateField} /></label>
        <label>Interview date<input name="interviewDate" type="date" value={form.interviewDate || ''} onChange={updateField} /></label>
        <label className="student-wide">Notes<textarea name="notes" rows="3" value={form.notes} onChange={updateField} maxLength={1000} /></label>
        <div className="student-actions">
          <button type="submit">{editingId ? 'Save changes' : 'Add application'}</button>
          {editingId && <button type="button" onClick={resetForm}>Cancel edit</button>}
        </div>
      </form>

      <h4>Deadline reminders</h4>
      {reminders.length === 0 ? <p>Add a date to an active application to see a reminder here.</p> : (
        <ul className="student-list">
          {reminders.map((item) => (
            <li key={`${item.id}-${item.label}`}>
              <strong>{companyName(item.companyId)}{item.role && ` · ${item.role}`}</strong>
              <p>{item.label} · {formatStudentDate(item.date)}{item.date < today ? ' · Overdue' : item.date === today ? ' · Due today' : ' · Upcoming'}</p>
            </li>
          ))}
        </ul>
      )}

      <h4>Saved applications</h4>
      {applications.length === 0 && <p>No applications saved yet.</p>}
      <ul className="student-list">
        {applications.map((item) => (
          <li key={item.id}>
            <strong>{companyName(item.companyId)}{item.role && ` · ${item.role}`}</strong>
            <p>{item.stage}</p>
            {item.notes && <p className="student-notes">{item.notes}</p>}
            <div className="student-actions">
              <button type="button" onClick={(event) => {
                setEditingId(item.id);
                setForm(item);
                event.currentTarget.closest('section').querySelector('select').focus();
              }}>Edit</button>
              <button type="button" onClick={() => {
                if (!window.confirm(`Remove your application for ${companyName(item.companyId)}?`)) return;
                onSave(applications.filter((application) => application.id !== item.id));
                if (item.id === editingId) resetForm();
              }}>Remove</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

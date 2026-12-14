import { useRef, useState } from 'react';
import { getPortalList, savePortalValue } from '../../services/portalStorage';
const fields = [['name', 'Full name'], ['email', 'Email'], ['phone', 'Phone'], ['links', 'Portfolio / LinkedIn URL'], ['education', 'Education'], ['skills', 'Skills'], ['projects', 'Projects'], ['experience', 'Experience / internships'], ['achievements', 'Achievements']];
const blank = Object.fromEntries(fields.map(([key]) => [key, '']));
export default function ResumeBuilder({ account }) {
  const storageKey = `placement_resume:${account}`;
  const [resume, setResume] = useState(() => ({ ...blank, ...getPortalList(storageKey)[0] }));
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const preview = useRef(null);
  const form = useRef(null);
  function validate() {
    const next = {};
    fields.forEach(([key, label]) => {
      if (!resume[key].trim()) next[key] = `${label} is required.`;
    });
    if (resume.name.trim() && resume.name.trim().length < 2) next.name = 'Enter at least 2 characters.';
    if (resume.email.trim() && (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(resume.email.trim()) || resume.email.trim().length > 254 || resume.email.trim().split('@')[0].length > 64)) next.email = 'Enter a valid email, such as name@example.com (maximum 254 characters).';
    if (resume.phone && !/^\d{10}$/.test(resume.phone)) next.phone = 'Enter exactly 10 digits.';
    if (resume.links.trim()) {
      try {
        const url = new URL(resume.links.trim());
        if (!['http:', 'https:'].includes(url.protocol) || !url.hostname.includes('.')) next.links = 'Enter a valid http:// or https:// website URL.';
      } catch { next.links = 'Enter a valid URL, such as https://linkedin.com/in/yourname.'; }
    }
    setErrors(next);
    if (Object.keys(next).length) {
      setMessage('Please correct the highlighted fields.');
      form.current.elements.namedItem(Object.keys(next)[0])?.focus();
      return false;
    }
    return true;
  }
  function updateField(key, value) {
    if (key === 'phone') value = value.replace(/\D/g, '').slice(0, 10);
    setResume(previous => ({ ...previous, [key]: value }));
    setErrors(previous => ({ ...previous, [key]: '' }));
    setMessage('');
  }
  function save(event) {
    event.preventDefault();
    if (!validate()) return;
    const cleaned = Object.fromEntries(Object.entries(resume).map(([key, value]) => [key, value.trim()]));
    setResume(cleaned);
    setMessage(savePortalValue(storageKey, [cleaned]) ? 'Resume saved in this browser.' : 'Unable to save. Download a copy before leaving.');
  }
  function download() {
    if (!validate()) return;
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Resume</title><style>body{font:15px/1.5 Arial,sans-serif;color:#17212b;max-width:760px;margin:40px auto;padding:20px}h1{font-size:30px}h2{font-size:17px;border-bottom:1px solid #ccc;padding-bottom:5px}p{white-space:pre-wrap;overflow-wrap:anywhere}@media print{body{margin:0;padding:0}button{display:none}section{break-inside:avoid}}@page{size:A4;margin:18mm}</style></head><body><button onclick="window.print()">Print / Save as PDF</button>${preview.current.innerHTML}</body></html>`;
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    const link = document.createElement('a'); link.href = url; link.download = 'placement-resume.html'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage('Resume downloaded. Open the file and choose Print / Save as PDF to create a PDF.');
  }
  return <section className="student-card" id="resume-builder"><h3>Resume builder</h3><p>Create a clean resume with a live preview. Download an editable HTML copy, then print it or save it as PDF.</p><div className="resume-layout">
    <form ref={form} className="student-form" onSubmit={save} noValidate>
      <p className="student-wide">All fields are required. Phone: 10 digits. If you have no experience or achievements yet, enter “Not yet”.</p>
      {fields.map(([key, label], index) => <div className="student-wide resume-field" key={key}>
        <label htmlFor={`resume-${key}`}>{label} *</label>
        {index < 4 ? <input id={`resume-${key}`} name={key} required
          type={key === 'email' ? 'email' : key === 'links' ? 'url' : key === 'phone' ? 'tel' : 'text'}
          inputMode={key === 'phone' ? 'numeric' : undefined}
          minLength={key === 'name' ? 2 : key === 'phone' ? 10 : undefined}
          maxLength={key === 'phone' ? 10 : key === 'email' ? 254 : 200}
          pattern={key === 'phone' ? '[0-9]{10}' : undefined}
          value={resume[key]} onChange={event => updateField(key, event.target.value)}
          aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `resume-${key}-error` : undefined} />
          : <textarea id={`resume-${key}`} name={key} required rows="3" maxLength={4000} value={resume[key]} onChange={event => updateField(key, event.target.value)} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `resume-${key}-error` : undefined} />}
        {errors[key] && <span className="resume-field-error" id={`resume-${key}-error`}>{errors[key]}</span>}
      </div>)}
      <div className="student-actions student-wide"><button type="submit">Save resume</button><button type="button" onClick={download}>Download resume</button></div>
    </form>
    <article ref={preview} className="resume-preview" aria-label="Resume preview"><h1>{resume.name || 'Your name'}</h1><p>{[resume.email, resume.phone, resume.links].filter(Boolean).join(' | ')}</p>{fields.slice(4).filter(([key]) => resume[key].trim()).map(([key, label]) => <section key={key}><h2>{label}</h2><p>{resume[key]}</p></section>)}</article>
    </div><p role="status">{message}</p></section>;
}

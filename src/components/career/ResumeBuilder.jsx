import { useRef, useState } from 'react';
import { getPortalList, savePortalValue } from '../../services/portalStorage';
const fields = [['name', 'Full name'], ['email', 'Email'], ['phone', 'Phone'], ['links', 'Portfolio / LinkedIn URL'], ['education', 'Education'], ['skills', 'Skills'], ['projects', 'Projects'], ['experience', 'Experience / internships'], ['achievements', 'Achievements']];
const blank = Object.fromEntries(fields.map(([key]) => [key, '']));
export default function ResumeBuilder({ account }) {
  const storageKey = `placement_resume:${account}`;
  const [resume, setResume] = useState(() => ({ ...blank, ...getPortalList(storageKey)[0] }));
  const [message, setMessage] = useState('');
  const preview = useRef(null);
  const form = useRef(null);
  function save(event) { event.preventDefault(); setMessage(savePortalValue(storageKey, [resume]) ? 'Resume saved in this browser.' : 'Unable to save. Download a copy before leaving.'); }
  function download() {
    if (!form.current.reportValidity()) return;
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Resume</title><style>body{font:15px/1.5 Arial,sans-serif;color:#17212b;max-width:760px;margin:40px auto;padding:20px}h1{font-size:30px}h2{font-size:17px;border-bottom:1px solid #ccc;padding-bottom:5px}p{white-space:pre-wrap;overflow-wrap:anywhere}@media print{body{margin:0;padding:0}button{display:none}section{break-inside:avoid}}@page{size:A4;margin:18mm}</style></head><body><button onclick="window.print()">Print / Save as PDF</button>${preview.current.innerHTML}</body></html>`;
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    const link = document.createElement('a'); link.href = url; link.download = 'placement-resume.html'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage('Resume downloaded. Open the file and choose Print / Save as PDF to create a PDF.');
  }
  return <section className="student-card" id="resume-builder"><h3>Resume builder</h3><p>Create a clean resume with a live preview. Download an editable HTML copy, then print it or save it as PDF.</p><div className="resume-layout">
    <form ref={form} className="student-form" onSubmit={save}>{fields.map(([key, label], index) => <label className="student-wide" key={key}>{label}{index < 4 ? <input required={index < 2} type={key === 'email' ? 'email' : key === 'links' ? 'url' : 'text'} maxLength={200} value={resume[key]} onChange={event => setResume({ ...resume, [key]: event.target.value })} /> : <textarea rows="3" maxLength={4000} value={resume[key]} onChange={event => setResume({ ...resume, [key]: event.target.value })} />}</label>)}<div className="student-actions student-wide"><button type="submit">Save resume</button><button type="button" onClick={download}>Download resume</button></div></form>
    <article ref={preview} className="resume-preview" aria-label="Resume preview"><h1>{resume.name || 'Your name'}</h1><p>{[resume.email, resume.phone, resume.links].filter(Boolean).join(' | ')}</p>{fields.slice(4).filter(([key]) => resume[key].trim()).map(([key, label]) => <section key={key}><h2>{label}</h2><p>{resume[key]}</p></section>)}</article>
    </div><p role="status">{message}</p></section>;
}

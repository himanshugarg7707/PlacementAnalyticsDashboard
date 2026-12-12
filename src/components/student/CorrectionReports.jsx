import { TOP_COMPANY_QUESTIONS } from '../../data/topCompanyQuestions';
import { useEffect, useRef, useState } from 'react';
import { formatStudentDate, getCompanyRecordLabel, getLocalDate } from '../../utils/studentPlacement';
import { validateCorrectionReport } from '../../utils/validation';

export default function CorrectionReports({ companies, reports, onSave, target }) {
  const [kind, setKind] = useState('Company record');
  const [record, setRecord] = useState(() => target?.record || '');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});
  const selectRef = useRef(null);

  useEffect(() => {
    if (target) {
      setKind('Company record');
      setRecord(target.record || '');
      selectRef.current?.focus();
    }
  }, [target]);

  function handleKindChange(nextKind) {
    setKind(nextKind);
    setRecord(nextKind === 'Company record' ? target?.record || '' : '');
    setErrors((prev) => ({ ...prev, record: undefined }));
  }

  function addReport(event) {
    event.preventDefault();
    const validationErrors = validateCorrectionReport({ kind, record, notes });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave([
      {
        id: crypto.randomUUID(),
        date: getLocalDate(),
        kind,
        record: record.trim(),
        notes: notes.trim(),
      },
      ...reports,
    ]);
    setRecord('');
    setNotes('');
    setErrors({});
  }

  function downloadReport(report) {
    const content = [report.kind, report.record, report.date, '', report.notes].join('\n');
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'placement-correction.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <section className="student-card" id="placement-corrections">
      <h3>Report incorrect information</h3>
      <p>Save a correction draft and download it to share with the placement team.</p>
      <form className="student-form" onSubmit={addReport} noValidate>
        <label>
          Report type
          <select ref={selectRef} value={kind} onChange={(event) => handleKindChange(event.target.value)}>
            <option>Company record</option>
            <option>Interview question</option>
            <option>Placement statistic</option>
          </select>
        </label>
        <label>
          Record
          {kind === 'Placement statistic' ? (
            <input
              name="record"
              placeholder="e.g. Total offers"
              maxLength={120}
              value={record}
              onChange={(event) => {
                setRecord(event.target.value);
                if (errors.record) setErrors((prev) => ({ ...prev, record: undefined }));
              }}
              required
            />
          ) : (
            <select
              key={kind}
              name="record"
              value={record}
              onChange={(event) => {
                setRecord(event.target.value);
                if (errors.record) setErrors((prev) => ({ ...prev, record: undefined }));
              }}
              required
            >
              <option value="">Select record</option>
              {kind === 'Company record'
                ? companies.map((company) => <option key={company.id}>{getCompanyRecordLabel(company)}</option>)
                : TOP_COMPANY_QUESTIONS.map((question) => <option key={question.id}>{question.company}: {question.question}</option>)}
            </select>
          )}
          {errors.record && <span className="student-error" role="alert">{errors.record}</span>}
        </label>
        <label className="student-wide">
          What should be corrected?
          <textarea
            name="notes"
            rows="3"
            maxLength={1000}
            value={notes}
            onChange={(event) => {
              setNotes(event.target.value);
              if (errors.notes) setErrors((prev) => ({ ...prev, notes: undefined }));
            }}
            required
          />
          {errors.notes && <span className="student-error" role="alert">{errors.notes}</span>}
        </label>
        <button type="submit">Save correction draft</button>
      </form>
      {reports.length > 0 && (
        <ul className="student-list">
          {reports.map((report) => (
            <li key={report.id}>
              <strong>{report.record}</strong>
              <p>{report.kind} · {formatStudentDate(report.date)}</p>
              <p className="student-notes">{report.notes}</p>
              <div className="student-actions">
                <button type="button" onClick={() => downloadReport(report)}>Download</button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('Remove this correction draft?')) {
                      onSave(reports.filter((item) => item.id !== report.id));
                    }
                  }}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

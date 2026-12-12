import { lazy, Suspense } from 'react';
import { OpeningsProvider } from '../../context/OpeningsContext';
import '../career/CareerTools.css';
const ResumeBuilder = lazy(() => import('../career/ResumeBuilder'));
const PlacementCalendar = lazy(() => import('../career/PlacementCalendar'));
import { useEffect, useMemo } from 'react';
import { getCampusCompanies } from '../../utils/campusCompanies';
import EligibilityChecker from './EligibilityChecker';
import CompanyComparison from './CompanyComparison';
import ApplicationTracker from './ApplicationTracker';
import PreparationProgress from './PreparationProgress';
import CorrectionReports from './CorrectionReports';
import useStudentList from '../../hooks/useStudentList';
import './StudentTools.css';

const sections = [
  ['resume-builder', 'Resume builder'],
  ['placement-calendar', 'Placement calendar'],
  ['student-eligibility', 'Eligibility'],
  ['student-comparison', 'Company comparison'],
  ['student-applications', 'Applications and deadlines'],
  ['student-preparation', 'Preparation'],
  ['placement-corrections', 'Corrections'],
];

export default function StudentTools({ college, account, progress, onSelectCompany, onOpenQuestions, reportTarget }) {
  const companies = useMemo(() => getCampusCompanies(college), [college]);
  const storageAccount = college.placement ? account : `${account}:${college.id}`;
  const [applications, saveApplications, applicationError] = useStudentList(storageAccount, 'applications');
  const [checklist, saveChecklist, checklistError] = useStudentList(storageAccount, 'checklist');
  const [reports, saveReports, reportError] = useStudentList(storageAccount, 'reports');

  useEffect(() => {
    if (reportTarget) document.getElementById('placement-corrections')?.scrollIntoView({ block: 'start' });
  }, [reportTarget]);

  return (
    <section id="student-tools" className="student-tools" aria-labelledby="student-tools-heading">
      <h2 id="student-tools-heading">Student tools · {college.shortName}</h2>
      <p>Your applications, study progress and correction drafts are saved in this browser.</p>
      {(applicationError || checklistError || reportError) && <p role="alert">Browser storage is unavailable. Recent changes may be lost when you leave this page.</p>}
      <nav className="student-actions student-jump-links" aria-label="Student tools sections">
        {sections.map(([id, label]) => (
          <button key={id} type="button" onClick={() => {
            const section = document.getElementById(id);
            section?.scrollIntoView({ block: 'start' });
            section?.querySelector('input, select, button')?.focus({ preventScroll: true });
          }}>{label}</button>
        ))}
      </nav>
      <Suspense fallback={<p role="status">Loading career tools…</p>}>
        <ResumeBuilder key={account} account={account} />
        <OpeningsProvider key={college.id} campusId={college.id}>
          <PlacementCalendar applications={applications} companies={companies} />
        </OpeningsProvider>
      </Suspense>
      <EligibilityChecker companies={companies} college={college} onSelectCompany={onSelectCompany} />
      <CompanyComparison companies={companies} college={college} />
      <ApplicationTracker companies={companies} applications={applications} onSave={saveApplications} />
      <PreparationProgress progress={progress} checklist={checklist} onSaveChecklist={saveChecklist} onOpenQuestions={onOpenQuestions} />
      <CorrectionReports companies={companies} key={reportTarget?.id || 'default'} reports={reports} onSave={saveReports} target={reportTarget} />
    </section>
  );
}

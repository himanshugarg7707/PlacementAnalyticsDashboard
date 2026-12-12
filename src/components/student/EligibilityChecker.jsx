import { useState } from 'react';
import { branchOptions, checkEligibility } from '../../utils/studentPlacement';
import PlacementSource from './PlacementSource';

export default function EligibilityChecker({ companies, college, onSelectCompany }) {
  const [student, setStudent] = useState(null);
  const [view, setView] = useState('matches');

  const handleSubmit = (event) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setStudent({
      branch: fields.get('branch'),
      cgpa: Number(fields.get('cgpa')),
      year: Number(fields.get('year')),
      backlogs: Number(fields.get('backlogs')),
    });
  };

  const results = student ? companies.map((company) => ({
    company,
    ...checkEligibility(company, student),
  })) : [];
  const matches = results.filter(({ reasons, missing }) =>
    !reasons.length && !missing.includes('eligible branches') && !missing.includes('minimum CGPA')
  );
  const visibleResults = view === 'matches' ? matches : results;

  return (
    <section className="student-card" id="student-eligibility">
      <h3>Eligibility checker</h3>
      <p>Check your profile against recorded recruiter criteria. Confirm current requirements with the placement cell before applying.</p>
      <form className="student-form" onSubmit={handleSubmit}>
        <label>Branch<select name="branch" defaultValue="" required>
          <option value="" disabled>Select branch</option>
          {branchOptions.map((branch) => <option key={branch}>{branch}</option>)}
        </select></label>
        <label>CGPA (out of 10)<input name="cgpa" type="number" min="0" max="10" step="0.01" required /></label>
        <label>Graduation year<input name="year" type="number" min="2000" max="2100" step="1" required /></label>
        <label>Active backlogs<input name="backlogs" type="number" min="0" step="1" required /></label>
        <button type="submit">Check companies</button>
      </form>
      {student && (
        <div className="student-results">
          <p role="status">{matches.length} companies match the recorded branch and CGPA criteria for {student.branch}, {student.cgpa} CGPA, class of {student.year}, with {student.backlogs} active backlogs.</p>
          <label>Show<select value={view} onChange={(event) => setView(event.target.value)}>
            <option value="matches">Branch and CGPA matches</option>
            <option value="all">All directory companies</option>
          </select></label>
          {visibleResults.length === 0 && <p>No matches with both branch and CGPA on record.</p>}
          {visibleResults.length > 0 && (
            <ul className="student-list student-scroll">
              {visibleResults.map(({ company, reasons, missing }) => (
                <li key={company.id}>
                  <button type="button" onClick={() => onSelectCompany(company)}>{company.name}</button>
                  <p>{reasons.length ? reasons.join(' ') : missing.length ? 'No conflict with the criteria on record.' : 'Matches all recorded criteria.'}</p>
                  {missing.length > 0 && <p>Missing: {missing.join(', ')}.</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      {college.placement ? <PlacementSource profile /> : null}
    </section>
  );
}

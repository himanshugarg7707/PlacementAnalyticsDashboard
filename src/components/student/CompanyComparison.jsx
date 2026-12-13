import { useState } from 'react';
import { getCompanyRecordLabel, getRecruiterProfile } from '../../utils/studentPlacement';
import PlacementSource from './PlacementSource';

const rows = [
  ['Sector', (company) => company.sector],
  ['Recorded package', (company) => `₹${company.ctc} LPA`],
  ['Roles', (company) => company.roles?.join(', ')],
  ['Hiring domains', (_, profile) => profile?.primaryDomains?.join(', ')],
  ['Target branches', (_, profile) => profile?.targetBranches?.join(', ')],
  ['Minimum CGPA', (_, profile) => profile?.minimumCpiCutoff],
  ['Hiring rounds', (_, profile) => profile?.evaluationStages?.map((stage) => stage.name).join(' · ')],
  ['India offices', (_, profile) => profile?.indiaOffices?.join(', ')],
  ['Job location', (company) => company.location],
];

export default function CompanyComparison({ companies, college }) {
  const [selectedIds, setSelectedIds] = useState(['', '', '']);
  const selected = selectedIds.map((id) => companies.find((company) => String(company.id) === id)).filter(Boolean);

  return (
    <section className="student-card" id="student-comparison">
      <h3>Compare companies</h3>
      <p>Choose two or three recruiters to compare their recorded packages, criteria and hiring stages.</p>
      <div className="student-form">
        {selectedIds.map((id, index) => (
          <label key={index}>Company {index + 1}
            <select value={id} onChange={(event) => {
              const nextId = event.target.value;
              setSelectedIds((previous) => previous.map((value, slot) => slot === index ? nextId : value));
            }}>
              <option value="">Select company</option>
              {companies.map((company) => (
                <option key={company.id} value={company.id} disabled={id !== String(company.id) && selectedIds.includes(String(company.id))}>
                  {getCompanyRecordLabel(company)}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      {selected.length >= 2 && (
        <div className="student-table-wrap" tabIndex={0} role="region" aria-label="Company comparison">
          <table>
            <thead><tr><th scope="col">Details</th>{selected.map((company) => <th scope="col" key={company.id}>{getCompanyRecordLabel(company)}</th>)}</tr></thead>
            <tbody>
              {rows.map(([label, getValue]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {selected.map((company) => (
                    <td key={company.id}>{getValue(company, company.demoProfile || getRecruiterProfile(company.id)) ?? 'Not recorded'}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {college.placement ? <PlacementSource profile /> : null}
    </section>
  );
}

import { useMemo, useState } from 'react';
import CompanyLogo from '../CompanyLogo';
import './CampusPlacements.css';

const recruiterNames = (report) => [
  ...new Set([
    ...(report.recruiters || []),
    ...Object.keys(report.recruiterOffers || {}),
    ...Object.keys(report.recruiterPackages || {}),
  ]),
];

const formatValue = (value) => (typeof value === 'number' ? value.toLocaleString('en-IN') : value);

function parseLpa(packageStr) {
  if (!packageStr) return 0;
  const text = String(packageStr).toLowerCase();
  const num = parseFloat(text.replace(/[^0-9.]/g, ''));
  if (Number.isNaN(num)) return 0;
  return text.includes('crore') ? num * 100 : num;
}

function SourcesDropdown({ reports, label = 'Published sources' }) {
  const [open, setOpen] = useState(false);
  const officialReports = reports.filter((report) => !report.demo && report.url);
  const demoReports = reports.filter((report) => report.demo);

  if (!officialReports.length && !demoReports.length) return null;

  return (
    <div className="campus-dropdown-box">
      <button
        type="button"
        className="campus-dropdown-trigger"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>
          {label} ({officialReports.length + demoReports.length})
        </span>
        <span className={`campus-dropdown-caret ${open ? 'is-open' : ''}`} aria-hidden="true">
          ▾
        </span>
      </button>

      {open && (
        <ul className="campus-dropdown-menu">
          {officialReports.map((report) => (
            <li key={report.url || report.title} className="campus-dropdown-item">
              <a href={report.url} target="_blank" rel="noreferrer">
                {report.title} ↗
              </a>
              <span>
                {report.period} · {report.scope}
              </span>
            </li>
          ))}
          {demoReports.map((report) => (
            <li key={report.title} className="campus-dropdown-item">

              <span>
                {report.period} · {report.scope}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function RecruiterCard({ name, reports, college, onSelectCompany }) {
  const [linksOpen, setLinksOpen] = useState(false);

  const matchingReports = useMemo(
    () => reports.filter((report) => recruiterNames(report).includes(name)),
    [reports, name]
  );

  const officialLinks = matchingReports.filter((report) => !report.demo && report.url);
  const demoReport = matchingReports.find((report) => report.demo);
  const officialPackage = matchingReports.find((r) => !r.demo && r.recruiterPackages?.[name])?.recruiterPackages?.[name];
  const primaryPackage = officialPackage || demoReport?.recruiterPackages?.[name] || 'Package not published';
  const primaryOffers = demoReport?.recruiterOffers?.[name];
  const periodLabel = demoReport?.period || matchingReports[0]?.period || 'Recorded';

  return (
    <li className="campus-recruiter-card">
      <div className="campus-recruiter-top">
        <button
          type="button"
          className="campus-company-button"
          onClick={() =>
            onSelectCompany({
              id: `${college.id}:${name}`,
              name,
              campusName: college.shortName,
              status: 'Recorded',
              type: 'Unclassified',
              sector: '',
              records: matchingReports,
            })
          }
        >
          <CompanyLogo company={{ name, sector: '' }} size={30} />
          <span>{name}</span>
        </button>

        <div className="campus-recruiter-meta">
          <strong className="campus-recruiter-pkg">{primaryPackage}</strong>
          <span className="campus-recruiter-offers">
            {primaryOffers != null
              ? `${primaryOffers} ${primaryOffers === 1 ? 'offer' : 'offers'} · ${periodLabel}`
              : periodLabel}
          </span>
        </div>
      </div>

      <div className="campus-recruiter-footer">
        {officialLinks.length > 0 && (
          <div className="campus-card-links-wrap">
            <button
              type="button"
              className="campus-links-toggle"
              aria-expanded={linksOpen}
              onClick={() => setLinksOpen((prev) => !prev)}
            >
              <span>
                {officialLinks.length === 1 ? 'Source link' : `Source links (${officialLinks.length})`}
              </span>
              <span className={`campus-dropdown-caret ${linksOpen ? 'is-open' : ''}`} aria-hidden="true">
                ▾
              </span>
            </button>

            {linksOpen && (
              <div className="campus-links-dropdown">
                {officialLinks.map((report) => (
                  <a key={report.url || report.title} href={report.url} target="_blank" rel="noreferrer">
                    {report.title} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        )}


      </div>
    </li>
  );
}

function RecruiterDirectory({ reports, college, onSelectCompany }) {
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const names = useMemo(
    () => [...new Set(reports.flatMap(recruiterNames))].sort((a, b) => a.localeCompare(b)),
    [reports]
  );

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = names.filter((name) => name.toLowerCase().includes(q));
    if (sortBy === 'name') return filtered;

    const demoReport = reports.find((r) => r.demo);
    return [...filtered].sort((a, b) => {
      if (sortBy === 'package') {
        const pkgA = parseLpa(
          reports.find((r) => !r.demo && r.recruiterPackages?.[a])?.recruiterPackages?.[a] ||
            demoReport?.recruiterPackages?.[a]
        );
        const pkgB = parseLpa(
          reports.find((r) => !r.demo && r.recruiterPackages?.[b])?.recruiterPackages?.[b] ||
            demoReport?.recruiterPackages?.[b]
        );
        return pkgB - pkgA;
      }
      const offA = demoReport?.recruiterOffers?.[a] ?? 0;
      const offB = demoReport?.recruiterOffers?.[b] ?? 0;
      return offB - offA;
    });
  }, [names, query, sortBy, reports]);

  return (
    <div className="campus-panel">
      <div className="campus-panel-head">
        <div>
          <h2>Recruiter directory</h2>
          <p>Explore recruiter details, compensation, and source links for {college.shortName}.</p>
        </div>
        <div className="campus-controls-row">
          <label className="campus-search">
            <span>Search recruiters</span>
            <input
              type="search"
              placeholder="Search company name..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <label className="campus-search campus-sort">
            <span>Sort by</span>
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              <option value="name">Name (A–Z)</option>
              <option value="package">Package (High–Low)</option>
              <option value="offers">Offers (High–Low)</option>
            </select>
          </label>
        </div>
      </div>

      <p className="campus-count-status" role="status">
        {matches.length} of {names.length} named recruiters
      </p>

      {matches.length ? (
        <ul className="campus-recruiters">
          {matches.map((name) => (
            <RecruiterCard
              key={name}
              name={name}
              reports={reports}
              college={college}
              onSelectCompany={onSelectCompany}
            />
          ))}
        </ul>
      ) : (
        <p>No recruiters match your search.</p>
      )}

      <SourcesDropdown reports={reports} label="All campus data sources" />
    </div>
  );
}

function ReportFigures({ report, showBranches }) {
  return (
    <div className="campus-panel">
      <div className="campus-report-header">
        <div className="campus-source">
          {!report.demo && (
            <span className="campus-official-badge">Official institute report</span>
          )}
          <span>
            {report.period} · {report.scope}
          </span>
        </div>
        {!report.demo && report.url && <SourcesDropdown reports={[report]} label="Report link" />}
      </div>

      {report.metrics && (
        <dl className="campus-metrics">
          {Object.entries(report.metrics).map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{formatValue(value)}</dd>
            </div>
          ))}
        </dl>
      )}

      {showBranches && report.branches && (
        <div className="campus-table-wrap" role="region" tabIndex={0} aria-label="Branch placement figures">
          <table>
            <thead>
              <tr>
                <th scope="col">Branch</th>
                {report.branchColumns.map((column) => (
                  <th scope="col" key={column}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(report.branches).map(([branch, values]) => (
                <tr key={branch}>
                  <th scope="row">{branch}</th>
                  {values.map((value, index) => (
                    <td key={report.branchColumns[index]}>{formatValue(value)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function CampusInsightsExtras({ college, reports, onSelectCompany, onOpenQuestions }) {
  const allRecruiters = useMemo(() => {
    const names = [...new Set(reports.flatMap(recruiterNames))];
    const demoReport = reports.find((r) => r.demo);
    return names
      .map((name) => {
        const officialPkg = reports.find((r) => !r.demo && r.recruiterPackages?.[name])?.recruiterPackages?.[name];
        const pkgText = officialPkg || demoReport?.recruiterPackages?.[name] || '—';
        const lpa = parseLpa(pkgText);
        const offers = demoReport?.recruiterOffers?.[name] ?? 0;
        const records = reports.filter((r) => recruiterNames(r).includes(name));
        return { name, pkgText, lpa, offers, records };
      })
      .sort((a, b) => b.lpa - a.lpa);
  }, [reports]);

  const topPaying = allRecruiters.slice(0, 6);
  const topHiring = useMemo(
    () => [...allRecruiters].sort((a, b) => b.offers - a.offers).slice(0, 6),
    [allRecruiters]
  );
  const maxLpa = Math.max(1, ...topPaying.map((r) => r.lpa));
  const maxOffers = Math.max(1, ...topHiring.map((r) => r.offers));

  const branchReport = reports.find((r) => r.branches);
  const branchEntries = branchReport ? Object.entries(branchReport.branches) : [];

  return (
    <>
      {topPaying.length > 0 && (
        <div className="campus-insights-split">
          <div className="campus-panel">
            <h3>Top Compensation Offers</h3>
            <p className="campus-panel-sub">Highest reported packages across {college.shortName} recruiters.</p>
            <div className="campus-bar-list">
              {topPaying.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  className="campus-bar-row"
                  onClick={() =>
                    onSelectCompany({
                      id: `${college.id}:${item.name}`,
                      name: item.name,
                      campusName: college.shortName,
                      status: 'Recorded',
                      type: 'Unclassified',
                      sector: '',
                      records: item.records,
                    })
                  }
                >
                  <div className="campus-bar-head">
                    <span className="campus-bar-title">
                      <CompanyLogo company={{ name: item.name, sector: '' }} size={22} />
                      <strong>{item.name}</strong>
                    </span>
                    <span className="font-mono">{item.pkgText}</span>
                  </div>
                  <div className="campus-bar-track">
                    <span
                      className="campus-bar-fill"
                      style={{ width: `${Math.max(12, Math.round((item.lpa / maxLpa) * 100))}%` }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="campus-panel">
            <h3>Top Volume Recruiters</h3>
            <p className="campus-panel-sub">Recruiters with the highest offer counts in the dataset.</p>
            <div className="campus-bar-list">
              {topHiring.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  className="campus-bar-row"
                  onClick={() =>
                    onSelectCompany({
                      id: `${college.id}:${item.name}`,
                      name: item.name,
                      campusName: college.shortName,
                      status: 'Recorded',
                      type: 'Unclassified',
                      sector: '',
                      records: item.records,
                    })
                  }
                >
                  <div className="campus-bar-head">
                    <span className="campus-bar-title">
                      <CompanyLogo company={{ name: item.name, sector: '' }} size={22} />
                      <strong>{item.name}</strong>
                    </span>
                    <span className="font-mono">
                      {item.offers} {item.offers === 1 ? 'offer' : 'offers'}
                    </span>
                  </div>
                  <div className="campus-bar-track">
                    <span
                      className="campus-bar-fill is-secondary"
                      style={{ width: `${Math.max(12, Math.round((item.offers / maxOffers) * 100))}%` }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {branchEntries.length > 0 && (
        <div className="campus-panel">
          <h3>Departmental Placement Snapshot</h3>
          <p className="campus-panel-sub">
            Branch-wise placement conversion across {branchEntries.length} engineering disciplines.
          </p>
          <div className="campus-metrics">
            {branchEntries.map(([branch, values]) => {
              const rateVal = values[values.length - 1];
              const pct = parseFloat(String(rateVal).replace('%', '')) || 0;
              return (
                <div key={branch} className="campus-branch-stat">
                  <dt>{branch}</dt>
                  <dd>{rateVal}</dd>
                  <div className="campus-bar-track">
                    <span className="campus-bar-fill" style={{ width: `${Math.min(100, pct)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {onOpenQuestions && (
        <div className="campus-panel campus-prep-callout">
          <div>
            <h3>Interview Question Bank</h3>
            <p className="campus-panel-sub">
              Practice commonly asked technical and HR questions from {college.shortName} recruiters.
            </p>
          </div>
          <button type="button" className="btn-primary" onClick={() => onOpenQuestions('All')}>
            Open Question Bank
          </button>
        </div>
      )}
    </>
  );
}

export default function CampusPlacements({ college, activeTab, onOpenQuestions, onSelectCompany }) {
  const recruiterReports = college.reports.filter((report) => recruiterNames(report).length);
  const branchReports = college.reports.filter((report) => report.branches);
  const metricReports = college.reports.filter((report) => report.metrics);
  const showDirectory = activeTab === 'recruiters';
  const showBranches = activeTab === 'branches';
  const showInsights = activeTab === 'insights';
  const showTools = activeTab === 'student-tools';
  const reports = showBranches ? branchReports : metricReports;

  return (
    <section className="campus-placements" id={activeTab}>
      {showDirectory && recruiterReports.length > 0 && (
        <RecruiterDirectory reports={recruiterReports} college={college} onSelectCompany={onSelectCompany} />
      )}

      {showDirectory && recruiterReports.length === 0 && (
        <div className="campus-panel">
          <h2>Recruiter names unavailable</h2>
          <p>
            We have published placement figures for {college.shortName}. A company list has not been added for this
            campus yet.
          </p>
        </div>
      )}

      {!showTools && reports.length > 0 && (
        <>
          <div className="campus-section-header">
            <h2>{showBranches ? 'Branch placement results' : 'Placement figures & analytics'}</h2>
            <SourcesDropdown reports={college.reports} label="Campus data sources" />
          </div>
          {reports.map((report) => (
            <ReportFigures key={report.url || report.title} report={report} showBranches={showBranches} />
          ))}
        </>
      )}

      {showInsights && (
        <CampusInsightsExtras
          college={college}
          reports={college.reports}
          onSelectCompany={onSelectCompany}
          onOpenQuestions={onOpenQuestions}
        />
      )}

      {!showTools && !showDirectory && reports.length === 0 && (
        <div className="campus-panel">
          <h2>{showBranches ? 'Branch figures unavailable' : 'Placement figures unavailable'}</h2>
          <p>Figures for this view have not been added. Check the institute’s published sources for their coverage.</p>
          <SourcesDropdown reports={college.reports} label="Published sources" />
        </div>
      )}
    </section>
  );
}

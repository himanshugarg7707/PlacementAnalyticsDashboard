export default function CampusCompanyProfile({ company }) {
  return (
    <div className="company-modal-overview-group">
      <h3>{company.campusName}</h3>
      {company.records.map((report) => (
        <section className="modal-section-card" key={report.url || report.title}>
          <h4>{report.period}</h4>

          <p>{report.scope}</p>
          <div className="modal-stats-grid">
            <div className="modal-stat-box"><span className="m-label">{report.demo ? 'Package' : 'Published package'}</span><strong className="m-value">{report.recruiterPackages?.[company.name] || 'Not published in this source'}</strong></div>
            <div className="modal-stat-box"><span className="m-label">{report.demo ? 'Offers' : 'Published offers'}</span><strong className="m-value">{report.recruiterOffers?.[company.name] ?? 'Not published in this source'}</strong></div>
          </div>
          {!report.demo && <a href={report.url} target="_blank" rel="noreferrer">{report.title} ↗</a>}
        </section>
      ))}
      <div className="modal-section-card">
        <h4>Company information</h4>
        <p>Current openings, CEO, HR contact and campus eligibility have not been verified in these reports.</p>
        <p>Mass hiring classification is unavailable where the report gives only selected offers.</p>
      </div>
    </div>
  );
}

import { memo } from 'react';
import { companies, collegeInfo } from '../data/placementData';
import PlacementSource from './student/PlacementSource';

const summaryStats = [
  { label: 'Highest package', value: `₹${collegeInfo.highestPackage} LPA` },
  { label: 'Average package', value: `₹${collegeInfo.averagePackage} LPA` },
  { label: 'Total offers', value: collegeInfo.totalOffers.toLocaleString() },
  { label: 'Recruiters', value: collegeInfo.totalCompanies.toLocaleString() },
];

function HeroSection({ college }) {
  return (
    <section className="portal-overview hero-section" aria-labelledby="portal-title">
      <img
        className="hero-background"
        src="/placement-growth-hero.png"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
      />
      <div className="hero-shade" aria-hidden="true" />

      <div className="hero-content">
        <div className="portal-overview-heading">
          <div>
            <p className="portal-eyebrow">Campus recruiting data</p>
            <h1 id="portal-title">{college.placement ? 'All Data One Place' : college.shortName}</h1>
            <p className="portal-description">
              {college.placement ? 'Compare employers, compensation, branch results, and hiring trends in one place.' : college.name === college.shortName ? null : college.name}
            </p>
          </div>
          {college.placement && <span className="data-period">{college.shortName} · {college.placement.session}</span>}
        </div>

        {college.demo && (
          <>

            <div className="overview-stats" aria-label="Campus summary">
              {Object.entries(college.demo.metrics).map(([label, value]) => (
                <div className="overview-stat" key={label}><span>{label}</span><strong>{value.toLocaleString('en-IN')}</strong></div>
              ))}
            </div>
          </>
        )}
        {college.placement && (
          <>
            <div className="overview-stats" aria-label="Career outcome summary">
              {summaryStats.map(({ label, value }) => (
                <div className="overview-stat" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
            <p className="coverage-note">
              {companies.length} recruiter records · Summary figures are institute-wide totals.
            </p>
            <PlacementSource />
          </>
        )}
      </div>
    </section>
  );
}

export default memo(HeroSection);

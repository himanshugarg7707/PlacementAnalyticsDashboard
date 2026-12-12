// Contributor: Diya Arora - Placement Records Table
import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { companies, collegeInfo } from '../data/placementData';
import CompanyLogo from './CompanyLogo';
import { getSavedFilters, savePortalValue } from '../services/portalStorage';
import PlacementSource from './student/PlacementSource';

export default function PlacementTable({
  searchTerm,
  setSearchTerm,
  filterType,
  setFilterType,
  shortlisted = [],
  onToggleShortlist,
  showToast,
  onSelectCompany,
  onOpenQuestions,
}) {
  const [savedFilters] = useState(getSavedFilters);
  const [selectedSector, setSelectedSector] = useState(savedFilters.sector);
  const [selectedBranch, setSelectedBranch] = useState(savedFilters.branch);
  const [ctcRange, setCtcRange] = useState(savedFilters.ctcRange);
  const [sortField, setSortField] = useState('ctc');
  const [sortDir, setSortDir] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const searchInputRef = useRef(null);

  const handleClearSearch = useCallback(() => {
    setSearchTerm('');
    searchInputRef.current?.focus();
  }, [setSearchTerm]);

  const uniqueSectors = useMemo(() => {
    const set = new Set(companies.map((c) => c.sector));
    return ['All', ...Array.from(set).sort()];
  }, []);

  const uniqueBranches = useMemo(() => {
    const set = new Set();
    companies.forEach((c) => c.branches.forEach((b) => set.add(b)));
    return ['All', ...Array.from(set).sort()];
  }, []);

  const filteredCompanies = useMemo(() => {
    let list = [...companies];

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.sector.toLowerCase().includes(q) ||
          c.branches.some((b) => b.toLowerCase().includes(q)) ||
          c.type.toLowerCase().includes(q)
      );
    }

    if (filterType === 'Shortlisted') {
      list = list.filter((c) => shortlisted.includes(c.id));
    } else if (filterType !== 'All') {
      list = list.filter((c) => c.type === filterType);
    }

    if (ctcRange === '30+') {
      list = list.filter((c) => c.ctc >= 30);
    } else if (ctcRange === '20-30') {
      list = list.filter((c) => c.ctc >= 20 && c.ctc < 30);
    } else if (ctcRange === '10-20') {
      list = list.filter((c) => c.ctc >= 10 && c.ctc < 20);
    } else if (ctcRange === 'below10') {
      list = list.filter((c) => c.ctc < 10);
    }

    if (selectedSector !== 'All') {
      list = list.filter((c) => c.sector === selectedSector);
    }

    if (selectedBranch !== 'All') {
      list = list.filter((c) => c.branches.includes(selectedBranch));
    }

    list.sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (typeof valA === 'string') {
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
        return sortDir === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      return sortDir === 'asc' ? valA - valB : valB - valA;
    });

    return list;
  }, [searchTerm, filterType, shortlisted, ctcRange, selectedSector, selectedBranch, sortField, sortDir]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterType, ctcRange, selectedSector, selectedBranch, pageSize]);

  const totalPages = pageSize === 'All' ? 1 : Math.ceil(filteredCompanies.length / pageSize);
  const paginatedCompanies = useMemo(() => {
    if (pageSize === 'All') return filteredCompanies;
    const start = (currentPage - 1) * pageSize;
    return filteredCompanies.slice(start, start + pageSize);
  }, [filteredCompanies, currentPage, pageSize]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  const getSortIndicator = (field) => {
    if (sortField !== field) return <span className="sort-hint">↕</span>;
    return <span className="sort-active">{sortDir === 'asc' ? '↑' : '↓'}</span>;
  };

  const resetAllFilters = () => {
    setSearchTerm('');
    setFilterType('All');
    setSelectedSector('All');
    setSelectedBranch('All');
    setCtcRange('All');
  };

  const handleExportCSV = () => {
    const headers = ['Company', 'Sector', 'CTC (LPA)', 'Offers', 'Tier', 'Branches', 'Status'];
    const rows = filteredCompanies.map((c) => [
      `"${c.name.replace(/"/g, '""')}"`,
      `"${c.sector.replace(/"/g, '""')}"`,
      c.ctc.toFixed(2),
      c.studentsHired,
      `"${c.type}"`,
      `"${c.branches.join(', ')}"`,
      `"${c.status}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'IIT_Bombay_Placement_Records_2024-25.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (showToast) {
      showToast('Exported placement records to CSV! 📥', 'success');
    }
  };

  const hasActiveFilters =
    searchTerm ||
    filterType !== 'All' ||
    selectedSector !== 'All' ||
    selectedBranch !== 'All' ||
    ctcRange !== 'All';

  const quickCategories = [
    { id: 'All', label: 'All Recruiters', count: collegeInfo.totalCompanies },
    { id: 'Super Dream', label: 'Super Dream (>20L)', count: collegeInfo.superDreamOffers },
    { id: 'Dream', label: 'Dream (10-20L)', count: collegeInfo.dreamOffers },
    { id: 'Normal', label: 'Core / Normal', count: collegeInfo.normalOffers },
  ];

  return (
    <section
      id="recruiters"
      data-section="placement-table-section"
      className="records-section"
      data-tab-section="recruiters"
    >
      <span id="placement-table-section" className="tab-anchor-alias" aria-hidden="true" />
      <span id="recruiters-directory" className="tab-anchor-alias" aria-hidden="true" />
      {/* Search Bar & Tier Filter Pills directly attached to Table */}
      <div className="table-search-header">
        <div className="hero-search-input-wrap">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="search-icon-svg"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={searchInputRef}
            type="text"
            className="hero-search-input"
            placeholder="Search company (Google, Microsoft), branch (CSE, EE), or sector..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search recruiters"
          />
          {searchTerm && (
            <button
              className="clear-btn"
              onClick={handleClearSearch}
              aria-label="Clear search query"
            >
              ✕
            </button>
          )}
        </div>

        <div className="hero-tier-pills">
          {quickCategories.map((cat) => (
            <button
              key={cat.id}
              className={`tier-pill ${filterType === cat.id ? 'active' : ''}`}
              onClick={() => setFilterType(cat.id)}
            >
              {cat.label}
            </button>
          ))}

          <button
            className={`tier-pill bookmark-filter-pill ${filterType === 'Shortlisted' ? 'active' : ''}`}
            onClick={() => setFilterType(filterType === 'Shortlisted' ? 'All' : 'Shortlisted')}
            title="View your saved target companies"
          >
            ⭐ Shortlisted {shortlisted.length > 0 && <span className="shortlist-count-badge">{shortlisted.length}</span>}
          </button>
        </div>
      </div>
      <div className="table-controls-bar">
        <div className="table-meta-info">
          <span className="results-count">
            <strong>{filteredCompanies.length}</strong> Recruiters on Record
          </span>
          {hasActiveFilters && (
            <button className="clear-filters-link" onClick={resetAllFilters}>
              Reset Filters ✕
            </button>
          )}
        </div>

        <div className="table-right-controls">
          <div className="select-wrap">
            <select
              className="minimal-select"
              value={ctcRange}
              onChange={(e) => setCtcRange(e.target.value)}
              aria-label="Filter by CTC Range"
            >
              <option value="All">All CTC Brackets</option>
              <option value="30+">₹30+ LPA</option>
              <option value="20-30">₹20 - ₹30 LPA</option>
              <option value="10-20">₹10 - ₹20 LPA</option>
              <option value="below10">&lt; ₹10 LPA</option>
            </select>
          </div>

          <div className="select-wrap">
            <select
              className="minimal-select"
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              aria-label="Filter by Sector"
            >
              <option value="All">All Sectors</option>
              {uniqueSectors.filter((s) => s !== 'All').map((sec) => (
                <option key={sec} value={sec}>{sec}</option>
              ))}
            </select>
          </div>

          <div className="select-wrap">
            <select
              className="minimal-select"
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              aria-label="Filter by Branch"
            >
              <option value="All">All Branches</option>
              {uniqueBranches.filter((b) => b !== 'All').map((br) => (
                <option key={br} value={br}>{br}</option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="minimal-export-btn"
            onClick={() => {
              const saved = savePortalValue('placement_directory_filters', {
                sector: selectedSector,
                branch: selectedBranch,
                ctcRange,
              });
              showToast(saved ? 'Directory filters saved.' : 'Browser storage is unavailable.', saved ? 'success' : 'info');
            }}
          >
            Save filters
          </button>
          <button
            className="minimal-export-btn"
            onClick={handleExportCSV}
            title="Export filtered records to CSV"
          >
            📥 Export CSV
          </button>
        </div>
      </div>

      <PlacementSource />

      {filteredCompanies.length === 0 ? (
        <div className="minimal-empty-state">
          <span className="empty-state-icon">🔍</span>
          <p>No recruiters match the selected criteria.</p>
          <button className="reset-btn-pill" onClick={resetAllFilters}>
            Show All Companies
          </button>
        </div>
      ) : (
        <div className="table-card">
          <div className="table-scroll-container">
            <table className="clean-table">
              <thead>
                <tr>
                  <th className="th-action-col">⭐</th>
                  <th className="th-num">#</th>
                  <th onClick={() => handleSort('name')} className="sortable">
                    Company {getSortIndicator('name')}
                  </th>
                  <th onClick={() => handleSort('sector')} className="sortable">
                    Sector {getSortIndicator('sector')}
                  </th>
                  <th onClick={() => handleSort('ctc')} className="sortable text-right">
                    CTC Package {getSortIndicator('ctc')}
                  </th>
                  <th onClick={() => handleSort('studentsHired')} className="sortable text-center">
                    Offers {getSortIndicator('studentsHired')}
                  </th>
                  <th>Tier</th>
                  <th>Eligible Branches</th>
                  <th>Drive Status</th>
                </tr>
              </thead>
              <tbody>
                {paginatedCompanies.map((c, idx) => {
                  const globalIdx = pageSize === 'All' ? idx + 1 : (currentPage - 1) * pageSize + idx + 1;
                  const isSaved = shortlisted.includes(c.id);

                  return (
                    <tr
                      key={c.id}
                      onClick={() => {
                        if (onSelectCompany) {
                          onSelectCompany(c);
                        } else if (showToast) {
                          showToast(`Opened ${c.name} details & questions! 💡`, 'info');
                        }
                      }}
                      className="clickable-row"
                    >
                      <td
                        className="td-star-cell"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleShortlist(c.id);
                        }}
                      >
                        <button
                          className={`row-star-btn ${isSaved ? 'starred' : ''}`}
                          title={isSaved ? 'Remove from shortlist' : 'Add to target shortlist'}
                          aria-label={`Shortlist ${c.name}`}
                        >
                          {isSaved ? '⭐' : '☆'}
                        </button>
                      </td>

                      <td className="td-num font-mono">{globalIdx}</td>
                      <td>
                        <div className="company-name-cell">
                          <CompanyLogo company={c} size={36} />
                          <div className="company-title-wrap">
                            <span className="company-title-text">{c.name}</span>
                            {onOpenQuestions && (
                              <button
                                type="button"
                                className="row-questions-chip"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onOpenQuestions(c.name);
                                }}
                                title={`View mostly asked questions for ${c.name}`}
                              >
                                💡 Qs
                              </button>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="sector-text">{c.sector}</td>
                      <td className="text-right">
                        <span className={`ctc-value-pill ${c.ctc >= 20 ? 'super-dream' : c.ctc >= 10 ? 'dream' : 'normal'}`}>
                          ₹{c.ctc.toFixed(1)} LPA
                        </span>
                      </td>
                      <td className="text-center font-mono font-bold">
                        <span className="offers-badge">{c.studentsHired}</span>
                      </td>
                      <td>
                        <span className={`clean-badge ${c.type.toLowerCase().replace(' ', '-')}`}>
                          {c.type}
                        </span>
                      </td>
                      <td>
                        <div className="branch-tags-row">
                          {c.branches.slice(0, 3).map((b) => (
                            <span className="branch-tag-item" key={b}>{b}</span>
                          ))}
                          {c.branches.length > 3 && (
                            <span className="branch-tag-item more">+{c.branches.length - 3}</span>
                          )}
                        </div>
                      </td>
                      <td>
                        <span className={`status-pill ${c.status.toLowerCase()}`}>
                          <span className="status-dot"></span>
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="table-footer-bar">
            <div className="page-size-selector">
              <span>Show:</span>
              {[15, 25, 50, 'All'].map((sz) => (
                <button
                  key={sz}
                  className={`size-btn ${pageSize === sz ? 'active' : ''}`}
                  onClick={() => setPageSize(sz)}
                >
                  {sz}
                </button>
              ))}
            </div>

            {totalPages > 1 && pageSize !== 'All' && (
              <div className="pagination-nav">
                <button
                  className="nav-page-btn"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                >
                  ← Prev
                </button>
                <span className="page-indicator font-mono">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  className="nav-page-btn"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

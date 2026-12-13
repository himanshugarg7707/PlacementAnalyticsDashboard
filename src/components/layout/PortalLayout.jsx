import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';
import { usePortal } from '../../context/PortalContext';
import { useTheme } from '../../context/ThemeContext';
import { useUiFilterStore } from '../../store/useUiFilterStore';
import { getCollege } from '../../data/colleges';
import { saveCollege } from '../../services/portalStorage';
import { getCompanyRecordLabel } from '../../utils/studentPlacement';
import { canManageOpenings } from '../../utils/access';
import Footer from '../Footer';
import HeroSection from '../HeroSection';
import Navbar from '../Navbar';
import Toast from '../Toast';

const CompanyDetailModal = lazy(() => import('../CompanyDetailModal'));
const CopyrightModal = lazy(() => import('../CopyrightModal'));
const ChangeCollegeModal = lazy(() => import('../ChangeCollegeModal'));
const TopQuestionsModal = lazy(() => import('../TopQuestionsModal'));

export const TAB_CONFIG = [
  { id: 'recruiters', label: 'Recruiters Directory', icon: '🏢', shortcut: '1' },
  { id: 'branches', label: 'Branch Analytics', icon: '🎓', shortcut: '2' },
  { id: 'insights', label: 'Placement Insights', icon: '📊', shortcut: '3' },
  { id: 'student-tools', label: 'Student tools', shortcut: '4' },
];

const HASH_MAP = {
  recruiters: 'recruiters',
  'recruiters-directory': 'recruiters',
  directory: 'recruiters',
  branches: 'branches',
  branchwise: 'branches',
  'branch-analytics': 'branches',
  'branch-wise': 'branches',
  insights: 'insights',
  'placement-insights': 'insights',
  analytics: 'insights',
  'student-tools': 'student-tools',
};

export function getTabFromHash(hash) {
  const clean = (hash || '').replace(/^#\/?/, '').toLowerCase().trim();
  return HASH_MAP[clean] || null;
}

export default function PortalLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { tabId, companyId } = useParams();

  const { theme, toggleTheme } = useTheme();
  const {
    authUser,
    account,
    college,
    selectCollege,
    shortlisted,
    toggleShortlist,
    toast,
    showToast,
    dismissToast,
    logout,
    questionProgress,
    updateQuestionProgress,
    placementData,
  } = usePortal();

  const activeTab = useUiFilterStore((state) => state.activeTab);
  const setActiveTab = useUiFilterStore((state) => state.setActiveTab);
  const searchTerm = useUiFilterStore((state) => state.searchTerm);
  const setSearchTerm = useUiFilterStore((state) => state.setSearchTerm);
  const filterType = useUiFilterStore((state) => state.filterType);
  const setFilterType = useUiFilterStore((state) => state.setFilterType);

  useEffect(() => {
    if (tabId && HASH_MAP[tabId.toLowerCase()]) {
      setActiveTab(HASH_MAP[tabId.toLowerCase()]);
    } else if (typeof window !== 'undefined' && window.location.hash) {
      const tab = getTabFromHash(window.location.hash);
      if (tab) setActiveTab(tab);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const [activeModalCompany, setActiveModalCompany] = useState(null);
  const [reportTarget, setReportTarget] = useState(null);
  const [isCopyrightOpen, setIsCopyrightOpen] = useState(false);
  const [isCollegePickerOpen, setIsCollegePickerOpen] = useState(false);
  const [isTopQuestionsOpen, setIsTopQuestionsOpen] = useState(false);
  const [questionsInitialCompany, setQuestionsInitialCompany] = useState('All');

  useEffect(() => {
    if (tabId && HASH_MAP[tabId.toLowerCase()]) {
      setActiveTab(HASH_MAP[tabId.toLowerCase()]);
    }
  }, [tabId]);

  useEffect(() => {
    if (!companyId) return;
    const match = placementData.companies.find(
      (c) => String(c.id) === String(companyId) || c.name.toLowerCase() === decodeURIComponent(companyId).toLowerCase()
    );
    if (match) {
      setActiveModalCompany(match);
    }
  }, [companyId, placementData.companies]);

  const handleOpenQuestions = useCallback((companyName = 'All') => {
    setActiveModalCompany(null);
    setQuestionsInitialCompany(companyName);
    setIsTopQuestionsOpen(true);
  }, []);

  const scrollToTargetSection = useCallback((targetTabId) => {
    const targetElement =
      document.getElementById(targetTabId) ||
      document.querySelector(`[data-tab-section="${targetTabId}"]`) ||
      document.getElementById('main-portal-content') ||
      document.querySelector('.main-portal-content');

    if (!targetElement) return;

    try {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch {
      const top = targetElement.getBoundingClientRect().top + window.pageYOffset - 88;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  const handleTabSelect = useCallback(
    (targetTabId, shouldScroll = true) => {
      setActiveTab(targetTabId);
      if (shouldScroll) setReportTarget(null);

      if (location.pathname !== '/') {
        navigate(`/#${targetTabId}`);
      } else if (typeof window !== 'undefined') {
        try {
          if (window.location.hash !== `#${targetTabId}`) {
            window.history.pushState(null, '', `#${targetTabId}`);
          }
        } catch {
          window.location.hash = targetTabId;
        }
      }

      if (shouldScroll) {
        setTimeout(() => {
          scrollToTargetSection(targetTabId);
        }, 30);
      }
    },
    [location.pathname, navigate, scrollToTargetSection]
  );

  useEffect(() => {
    const handleHashChange = () => {
      const newHashTab = getTabFromHash(window.location.hash);
      if (newHashTab) {
        setReportTarget(null);
        setActiveTab(newHashTab);
        setTimeout(() => {
          scrollToTargetSection(newHashTab);
        }, 50);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [scrollToTargetSection]);

  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if (
        ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName) ||
        activeModalCompany ||
        isCopyrightOpen ||
        isCollegePickerOpen ||
        isTopQuestionsOpen
      ) {
        return;
      }

      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const tab = TAB_CONFIG.find((entry) => entry.shortcut === e.key);
      if (tab) {
        handleTabSelect(tab.id);
        showToast(`Switched to ${tab.label}`, 'info');
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [activeModalCompany, isCopyrightOpen, isCollegePickerOpen, isTopQuestionsOpen, handleTabSelect, showToast]);

  const handleCloseCompanyModal = useCallback(() => {
    setActiveModalCompany(null);
    if (companyId) {
      navigate('/', { replace: true });
    }
  }, [companyId, navigate]);

  const outletContext = {
    activeTab,
    searchTerm,
    setSearchTerm,
    filterType,
    setFilterType,
    shortlisted,
    toggleShortlist,
    showToast,
    setActiveModalCompany,
    handleOpenQuestions,
    college,
    account,
    questionProgress,
    reportTarget,
  };

  return (
    <div
      className={`portal-container theme-${theme}`}
      data-theme={theme}
      style={{
        backgroundColor: theme === 'light' ? '#f4f5f3' : '#111315',
        color: theme === 'light' ? '#202522' : '#f0f1ef',
        colorScheme: theme,
      }}
    >
      <div className="ambient-glow glow-top" />
      <div className="ambient-glow glow-bottom" />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={dismissToast}
        />
      )}

      <Navbar
        activeTab={location.pathname === '/admin' ? 'admin' : activeTab}
        setActiveTab={setActiveTab}
        onTabSelect={(id) => id === 'admin' ? navigate('/admin') : handleTabSelect(id)}
        shortlistedCount={college.placement ? shortlisted.length : 0}
        user={authUser}
        onLogout={logout}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenQuestions={() => handleOpenQuestions('All')}
        collegeName={college.shortName}
        onChangeCollege={() => setIsCollegePickerOpen(true)}
        onLogin={() => navigate('/login')}
        tabs={canManageOpenings(authUser) ? [...TAB_CONFIG, { id: 'admin', label: 'Manage openings' }] : TAB_CONFIG}
      />

      {location.pathname !== '/admin' && <HeroSection college={college} />}

      <main id="main-portal-content" className="main-portal-content" role="main">
        <Outlet context={outletContext} />
      </main>

      <Suspense fallback={null}>
        {activeModalCompany && (
          <CompanyDetailModal
            company={activeModalCompany}
            onClose={handleCloseCompanyModal}
            isShortlisted={shortlisted.includes(activeModalCompany.id)}
            onToggleShortlist={activeModalCompany.records ? undefined : toggleShortlist}
            onOpenAllQuestions={handleOpenQuestions}
            onReport={() => {
              setReportTarget({ id: crypto.randomUUID(), record: getCompanyRecordLabel(activeModalCompany) });
              setActiveModalCompany(null);
              handleTabSelect('student-tools', false);
            }}
            showToast={showToast}
          />
        )}

        {isTopQuestionsOpen && (
          <TopQuestionsModal
            isOpen={isTopQuestionsOpen}
            initialCompany={questionsInitialCompany}
            progress={questionProgress}
            onProgressChange={updateQuestionProgress}
            onClose={() => setIsTopQuestionsOpen(false)}
            showToast={showToast}
          />
        )}

        {isCopyrightOpen && (
          <CopyrightModal
            onClose={() => setIsCopyrightOpen(false)}
            showToast={showToast}
          />
        )}

        {isCollegePickerOpen && (
          <ChangeCollegeModal
            college={college}
            onChange={(id) => {
              const nextCollege = getCollege(id);
              selectCollege(id);
              setIsCollegePickerOpen(false);
              if (nextCollege.id !== college.id) {
                const saved = saveCollege(nextCollege.id);
                showToast(saved ? `Switched to ${nextCollege.shortName}` : `Switched to ${nextCollege.shortName} for this visit only.`);
              }
            }}
            onClose={() => setIsCollegePickerOpen(false)}
          />
        )}
      </Suspense>

      <Footer
        college={college}
        onOpenLegal={() => setIsCopyrightOpen(true)}
      />
    </div>
  );
}

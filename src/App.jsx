// Contributors: Himanshu Garg (UI Aesthetics, Theme System, Scroll Showcase & Login Portal), Diya Arora (Top Questions Bank, Navigation & Anchors), Yuvraj Yadav (Branch Roadmap & Toast), Alankrit Narang (Insights & Foundation)
import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes, useNavigate, useOutletContext } from 'react-router-dom';
import PortalLayout from './components/layout/PortalLayout';
import PlacementTable from './components/PlacementTable';
import AsyncStateBoundary from './components/common/AsyncStateBoundary';
import { usePortal } from './context/PortalContext';
import './flatDark.css';

const RecruiterAdminPage = lazy(() => import('./components/career/RecruiterAdminPage'));
const LoginPage = lazy(() => import('./components/LoginPage'));
const BranchWise = lazy(() => import('./components/BranchWise'));
const PlacementInsights = lazy(() => import('./components/insights/PlacementInsights'));
const StudentTools = lazy(() => import('./components/student/StudentTools'));
const CampusPlacements = lazy(() => import('./components/campus/CampusPlacements'));

function PortalTabContent() {
  const {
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
  } = useOutletContext();

  const { placementStatus, placementError, refetchPlacements } = usePortal();

  return (
    <Suspense fallback={<div className="empty-state-clean" role="status"><p className="empty-title">Loading section...</p></div>}>
      {college.reports && activeTab !== 'student-tools' && (
        <CampusPlacements
          onSelectCompany={setActiveModalCompany}
          key={college.id}
          college={college}
          activeTab={activeTab}
          onOpenQuestions={handleOpenQuestions}
        />
      )}

      {college.placement && activeTab === 'recruiters' && (
        <AsyncStateBoundary
          status={placementStatus}
          error={placementError}
          onRetry={refetchPlacements}
        >
          <PlacementTable
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filterType={filterType}
            setFilterType={setFilterType}
            shortlisted={shortlisted}
            onToggleShortlist={toggleShortlist}
            showToast={showToast}
            onSelectCompany={setActiveModalCompany}
            onOpenQuestions={handleOpenQuestions}
          />
        </AsyncStateBoundary>
      )}

      {college.placement && activeTab === 'branches' && <BranchWise />}

      {activeTab === 'student-tools' && (
        <StudentTools
          key={account + college.id}
          college={college}
          account={account}
          progress={questionProgress}
          onSelectCompany={setActiveModalCompany}
          onOpenQuestions={handleOpenQuestions}
          reportTarget={reportTarget}
        />
      )}

      {college.placement && activeTab === 'insights' && (
        <PlacementInsights
          onSelectCompany={setActiveModalCompany}
          onOpenQuestions={handleOpenQuestions}
          showToast={showToast}
        />
      )}
    </Suspense>
  );
}

function LoginRoute() {
  const navigate = useNavigate();
  const { login } = usePortal();

  return (
    <Suspense fallback={null}>
      <LoginPage
        onLoginSuccess={(user) => {
          login(user);
          navigate('/');
        }}
      />
    </Suspense>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Dedicated Login & Account Creation Route */}
      <Route path="/login" element={<LoginRoute />} />

      {/* Nested & Dynamic Portal Routes */}
      <Route path="/" element={<PortalLayout />}>
        <Route index element={<PortalTabContent />} />
        <Route path="admin" element={<Suspense fallback={<p role="status">Loading workspace…</p>}><RecruiterAdminPage /></Suspense>} />
        <Route path="portal/:tabId" element={<PortalTabContent />} />
        <Route path="company/:companyId" element={<PortalTabContent />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

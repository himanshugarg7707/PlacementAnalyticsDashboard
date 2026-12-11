const THEME_KEY = 'iitb_portal_theme';
const SHORTLIST_KEY = 'iitb_shortlisted_recruiters';

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

export function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY) || 'dark';
  } catch {
    return 'dark';
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Theme still works for the current page when storage is unavailable.
  }
}

export function getShortlist() {
  return readJson(SHORTLIST_KEY, []);
}

export function saveShortlist(companyIds) {
  try {
    localStorage.setItem(SHORTLIST_KEY, JSON.stringify(companyIds));
  } catch {
    // Shortlisting still works until the page is refreshed.
  }
}

export function getPortalList(key) {
  const list = readJson(key, []);
  return Array.isArray(list) ? list : [];
}

export function savePortalValue(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function getSavedFilters() {
  const filters = readJson('placement_directory_filters', null);
  return {
    sector: filters?.sector || 'All',
    branch: filters?.branch || 'All',
    ctcRange: filters?.ctcRange || 'All',
  };
}

const COLLEGE_KEY = 'placement_selected_college';

export function getSavedCollege() {
  return readJson(COLLEGE_KEY, null);
}

export function saveCollege(collegeId) {
  return savePortalValue(COLLEGE_KEY, collegeId);
}

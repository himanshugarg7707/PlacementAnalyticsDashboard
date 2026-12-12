export function validateOpening(value) {
  if (!value || typeof value !== 'object') return 'Opening data is required.';
  if (typeof value.company !== 'string' || typeof value.role !== 'string' || !value.company.trim() || !value.role.trim()) return 'Company and role are required.';
  if (typeof value.branches !== 'string' || !value.branches.trim()) return 'Enter at least one eligible branch.';
  if (value.minCgpa === '' || value.minCgpa == null || !Number.isFinite(Number(value.minCgpa)) || Number(value.minCgpa) < 0 || Number(value.minCgpa) > 10) return 'CGPA must be between 0 and 10.';
  if (!['Open', 'Closed'].includes(value.status)) return 'Choose a valid status.';
  const dates = ['deadline', 'driveDate', 'assessmentDate', 'interviewDate'];
  for (const key of dates) {
    const date = value[key];
    if (date && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || new Date(date).toISOString().slice(0, 10) !== date)) return 'Enter valid dates.';
  }
  if (!value.deadline) return 'Application deadline is required.';
  if (value.assessmentDate && value.interviewDate && value.interviewDate < value.assessmentDate) return 'Interview cannot be before the assessment.';
  return '';
}

export function getCalendarEvents(openings, applications, companies) {
  const events = [];
  const add = (item, title, fields, source) => fields.forEach(([field, type]) => {
    if (item[field]) events.push({ id: `${source}-${item.id}-${field}`, title, date: item[field], type, source });
  });
  openings.filter(item => item.status === 'Open').forEach(item => add(item, `${item.company} · ${item.role}`, [['deadline', 'Deadline'], ['driveDate', 'Drive'], ['assessmentDate', 'Assessment'], ['interviewDate', 'Interview']], 'Opening'));
  applications.filter(item => !['Closed', 'Offer'].includes(item.stage)).forEach(item => {
    const company = companies.find(company => String(company.id) === String(item.companyId));
    add(item, `${company?.name || 'Company'} · ${item.role || 'Application'}`, [['applicationDate', 'Deadline'], ['assessmentDate', 'Assessment'], ['interviewDate', 'Interview']], 'My application');
  });
  return events.sort((a, b) => a.date.localeCompare(b.date));
}

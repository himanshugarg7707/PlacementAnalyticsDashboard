import { branches, companies, detailedRecruiterProfiles } from '../data/placementData';

export const branchOptions = [...new Set([
  ...branches.map((branch) => branch.shortName),
  ...companies.flatMap((company) => company.branches),
  ...detailedRecruiterProfiles.flatMap((profile) => profile.targetBranches || []),
])].sort();

export const companyOptions = [...companies].sort((a, b) => a.name.localeCompare(b.name));

export function getCompanyRecordLabel(company) {
  if (company.records) return company.name;
  const duplicate = companies.some((item) => item.id !== company.id && item.name === company.name);
  return duplicate ? `${company.name} · ₹${company.ctc} LPA · record ${company.id}` : company.name;
}

export function getRecruiterProfile(companyId) {
  return detailedRecruiterProfiles.find((profile) => profile.companyId === companyId);
}

export function checkEligibility(company, student) {
  const profile = company.demoProfile || getRecruiterProfile(company.id);
  const reasons = [];
  const missing = [];
  const eligibleBranches = profile?.targetBranches;
  const cutoff = profile?.minimumCpiCutoff;

  if (eligibleBranches?.length) {
    if (!eligibleBranches.includes(student.branch)) reasons.push('Branch outside the listed target branches.');
  } else {
    missing.push('eligible branches');
  }

  if (Number.isFinite(cutoff)) {
    if (student.cgpa < cutoff) reasons.push(`CGPA below the listed cutoff of ${cutoff}.`);
  } else {
    missing.push('minimum CGPA');
  }

  if (profile?.graduationYears?.length) {
    if (!profile.graduationYears.includes(student.year)) reasons.push('Graduation year outside the listed cohort.');
  } else {
    missing.push('graduation year');
  }

  if (Number.isInteger(profile?.maxBacklogs)) {
    if (student.backlogs > profile.maxBacklogs) reasons.push('Active backlogs exceed the listed limit.');
  } else {
    missing.push('recruiter backlog policy');
  }

  return { reasons, missing };
}

export function getLocalDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatStudentDate(date) {
  return new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' }).format(new Date(`${date}T00:00:00`));
}

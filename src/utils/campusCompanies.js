import { companies } from '../data/placementData';

export function getCampusCompanies(college) {
  if (college.placement) return companies;
  return Object.keys(college.demo.recruiterPackages).map((name, index) => ({
    id: college.id + ':' + name,
    name,
    campusName: college.shortName,
    status: 'Demo',
    type: 'Sample',
    sector: 'Demo recruiter',
    ctc: Number(college.demo.recruiterPackages[name].match(/[\d.]+/)[0]),
    branches: ['CSE', 'ECE', 'EE', 'ME', 'CE'],
    demoProfile: {
      targetBranches: ['CSE', 'ECE', 'EE', 'ME', 'CE'],
      minimumCpiCutoff: 6 + (index % 5) * 0.5,
      graduationYears: [2025, 2026, 2027],
      maxBacklogs: index % 2,
    },
    records: college.reports.filter((report) =>
      report.recruiters?.includes(name) || report.recruiterPackages?.[name] != null || report.recruiterOffers?.[name] != null
    ),
  }));
}

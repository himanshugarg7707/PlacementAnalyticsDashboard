// Stable sample figures for project demonstrations, scaled by NIRF Engineering ranking tier. Never treated as college reports.
const sampleRecruiters = ['Microsoft', 'Amazon', 'Adobe', 'Deloitte', 'Infosys', 'Accenture', 'TCS', 'Wipro'];
const sampleBranches = ['Computer Science', 'Electronics and Communication', 'Electrical Engineering', 'Mechanical Engineering', 'Civil Engineering'];

// NIRF Engineering ranking -> target demo average and realistic highest package (LPA)
const NIRF_COLLEGE_BENCHMARKS = {
  'iit-madras': { avg: 22.0, highest: 148.0 },
  'iit-delhi': { avg: 22.8, highest: 155.0 },
  'iit-kanpur': { avg: 21.8, highest: 142.0 },
  'iit-kharagpur': { avg: 20.5, highest: 130.0 },
  'iit-roorkee': { avg: 19.5, highest: 120.0 },
  'iit-guwahati': { avg: 18.8, highest: 115.0 },
  'iit-hyderabad': { avg: 20.8, highest: 66.13 },
  'nit-trichy': { avg: 16.8, highest: 64.0 },
  'iit-bhu': { avg: 18.5, highest: 220.0 },
  'vit-vellore': { avg: 9.8, highest: 52.0 },
  'nit-surathkal': { avg: 15.8, highest: 58.0 },
  'nit-rourkela': { avg: 14.4, highest: 64.3 },
  'bits-pilani': { avg: 18.2, highest: 72.0 },
  'nit-warangal': { avg: 15.4, highest: 56.0 },
  'dtu': { avg: 15.2, highest: 85.0 },
  'amrita-bengaluru': { avg: 9.2, highest: 42.0 },
  'thapar': { avg: 11.8, highest: 61.03 },
  'srmist': { avg: 8.2, highest: 44.0 },
  'chandigarh-university': { avg: 7.4, highest: 38.0 },
  'kiit': { avg: 7.8, highest: 40.0 },
  'mnit-jaipur': { avg: 13.5, highest: 52.0 },
  'lpu': { avg: 6.8, highest: 58.0 },
  'mit-manipal': { avg: 10.4, highest: 46.0 },
  'nsut': { avg: 14.6, highest: 60.0 },
  'mnnit-allahabad': { avg: 14.2, highest: 54.0 },
  'coep': { avg: 11.4, highest: 45.0 },
  'iiit-delhi': { avg: 16.4, highest: 62.0 },
  'pec': { avg: 12.6, highest: 48.0 },
  'chitkara-punjab': { avg: 7.2, highest: 43.0 },
};

export function addDemoPlacement(college, index) {
  const names = [...new Set([
    ...college.reports.flatMap((report) => [
      ...(report.recruiters || []),
      ...Object.keys(report.recruiterOffers || {}),
      ...Object.keys(report.recruiterPackages || {}),
    ]),
    ...sampleRecruiters,
  ])];

  const benchmark = NIRF_COLLEGE_BENCHMARKS[college.id] ?? { avg: 10.0, highest: 40.0 };
  const targetAvg = benchmark.avg;
  const targetHighest = benchmark.highest;
  const spread = Math.max(3.0, targetAvg * 0.42);
  const recruiterPackages = {};
  const recruiterOffers = {};
  let totalOffers = 0;
  let totalCompensation = 0;
  let highestPackage = 0;

  names.forEach((name, position) => {
    const isPeakRecruiter = position === 0;
    const offset = (((position * 7 + index * 3) % 11) - 5) / 5; // -1.0 .. +1.0
    const packageLpa = isPeakRecruiter
      ? targetHighest
      : Number(Math.max(4.0, Math.min(targetHighest * 0.75, targetAvg + offset * spread)).toFixed(1));
    const offers = isPeakRecruiter ? 1 : 6 + ((position * 11 + index * 5) % 44);
    recruiterPackages[name] = `₹${packageLpa} LPA`;
    recruiterOffers[name] = offers;
    totalOffers += offers;
    totalCompensation += packageLpa * offers;
    highestPackage = Math.max(highestPackage, packageLpa);
  });

  const computedAvg = totalCompensation / totalOffers;
  const displayAvg = Math.min(targetAvg, Number(computedAvg.toFixed(1)));

  const branches = Object.fromEntries(sampleBranches.map((branch, position) => {
    const registered = 100 + ((index * 13 + position * 19) % 100);
    const placed = Math.floor(registered * (0.7 + ((index + position) % 25) / 100));
    return [branch, [registered, placed, `${(placed / registered * 100).toFixed(1)}%`]];
  }));

  const demo = {
    demo: true,
    title: 'Campus dataset',
    period: '2025–26 season',
    scope: 'Campus recruitment overview.',
    recruiterPackages,
    recruiterOffers,
    metrics: {
      'Highest package': `₹${highestPackage} LPA`,
      'Average package per offer': `₹${displayAvg.toFixed(1)} LPA`,
      'Total offers': totalOffers,
      'Recruiters': names.length,
    },
    branchColumns: ['Registered', 'Placed', 'Placement rate'],
    branches,
  };

  return { ...college, demo, reports: [...college.reports, demo] };
}

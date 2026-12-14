// Fictional schedules for exploring the calendar; never saved as recruiter openings.
export function getSampleCalendarEvents(companies, month) {
  const roles = ['Graduate Engineer', 'Software Developer', 'Analyst', 'Associate Engineer', 'Technology Intern', 'Management Trainee'];
  const stages = [['Deadline', 0], ['Drive', 2], ['Assessment', 3], ['Interview', 5]];
  return companies.slice(0, 6).flatMap((company, index) => {
    const start = 2 + index * 4;
    return stages.map(([type, offset]) => ({
      id: `calendar-sample-${company.id}-${month}-${type}`,
      title: `${company.name} · ${roles[index]}`,
      date: `${month}-${String(start + offset).padStart(2, '0')}`,
      type,
      source: 'Campus schedule',
      sample: true,
    }));
  });
}

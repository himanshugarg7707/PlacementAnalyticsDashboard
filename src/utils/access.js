// Controls navigation only. The server separately verifies management credentials.
export function canManageOpenings(user) {
  return ['admin', 'recruiter', 'coordinator'].includes(user?.role?.toLowerCase());
}

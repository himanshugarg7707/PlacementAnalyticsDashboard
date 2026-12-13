export async function requestOpenings(path, options = {}) {
  const response = await fetch(`/api/openings${path}`, options);
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) throw new Error(data?.message || 'Openings are temporarily unavailable. Please try again shortly.');
  return data;
}

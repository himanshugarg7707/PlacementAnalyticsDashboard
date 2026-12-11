export class ApiError extends Error {
  constructor(message, status = 0, code = 'API_ERROR') {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

const DEFAULT_TIMEOUT_MS = 8000;

async function requestJson(url, { signal, timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(new Error('Request timed out')), timeoutMs);

  const forwardAbort = () => controller.abort(signal?.reason);
  if (signal) {
    if (signal.aborted) {
      clearTimeout(timeoutId);
      throw new DOMException('Aborted', 'AbortError');
    }
    signal.addEventListener('abort', forwardAbort, { once: true });
  }

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new ApiError(`Request failed with status ${response.status}`, response.status, 'HTTP_ERROR');
    }

    const payload = await response.json();
    if (!payload || typeof payload !== 'object') {
      throw new ApiError('Invalid JSON payload received from server', 500, 'INVALID_PAYLOAD');
    }

    return payload;
  } catch (error) {
    if (error?.name === 'AbortError' || signal?.aborted) {
      throw error;
    }
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(error?.message || 'Network request failed', 0, 'NETWORK_ERROR');
  } finally {
    clearTimeout(timeoutId);
    if (signal) {
      signal.removeEventListener('abort', forwardAbort);
    }
  }
}

export async function fetchPlacementData({ signal } = {}) {
  return requestJson('/api/placements.json', { signal });
}

export async function fetchCompanyById(companyId, { signal } = {}) {
  const data = await fetchPlacementData({ signal });
  const companies = Array.isArray(data?.companies) ? data.companies : [];
  const match = companies.find(
    (item) => String(item.id) === String(companyId) || item.name.toLowerCase() === String(companyId).toLowerCase()
  );
  if (!match) {
    throw new ApiError(`Company "${companyId}" not found`, 404, 'NOT_FOUND');
  }
  return match;
}

import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApiError, fetchCompanyById, fetchPlacementData } from '../placementApi';

describe('placementApi', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches placement data successfully', async () => {
    const mockPayload = { companies: [{ id: 1, name: 'Google' }] };
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockPayload,
      })
    );

    const data = await fetchPlacementData();
    expect(data).toEqual(mockPayload);
    expect(fetch).toHaveBeenCalledWith(
      '/api/placements.json',
      expect.objectContaining({ method: 'GET' })
    );
  });

  it('throws ApiError when response is not ok', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      })
    );

    await expect(fetchPlacementData()).rejects.toThrow(ApiError);
  });

  it('throws 404 ApiError when company is not found', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ companies: [{ id: 1, name: 'Google' }] }),
      })
    );

    await expect(fetchCompanyById('unknown')).rejects.toMatchObject({
      status: 404,
      code: 'NOT_FOUND',
    });
  });
});

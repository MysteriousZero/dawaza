import { afterEach, describe, expect, it, vi } from 'vitest';
import { getStorefrontIdentity } from './marketplace';

describe('getStorefrontIdentity', () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('returns mock storefront identity for known slug', async () => {
		const result = await getStorefrontIdentity('sharma-medical');
		expect(result.source).toBe('mock');
		expect(result.data.slug).toBe('sharma-medical');
		expect(result.data.displayName).toBe('Sharma Medical & Wellness');
		expect(result.data.branding.preset).toBe('teal');
	});

	it('throws 404 ApiError for unknown slug in mock mode', async () => {
		await expect(
			getStorefrontIdentity('unknown-pharmacy')
		).rejects.toMatchObject({
			status: 404,
			code: 'urn:dawaza:problem:storefront-not-found'
		});
	});
});

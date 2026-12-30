import type {
	MarketplaceHomeData,
	StorefrontConfig
} from '#lib/types/storefront';
import { apiRequest } from './client';
import { isMockMode } from './config';
import { ApiError } from './errors';
import { MOCK_MARKETPLACE_HOME, MOCK_STOREFRONTS } from './mocks/marketplace';

export async function getMarketplaceHome(fetchFn?: typeof fetch): Promise<{
	data: MarketplaceHomeData;
	source: 'mock' | 'api';
}> {
	if (isMockMode()) {
		return { data: MOCK_MARKETPLACE_HOME, source: 'mock' };
	}

	const data = await apiRequest<MarketplaceHomeData>('/marketplace/home', {
		fetchFn
	});
	return { data, source: 'api' };
}

export async function getPharmacyStorefront(
	slug: string,
	fetchFn?: typeof fetch
): Promise<{
	data: StorefrontConfig;
	source: 'mock' | 'api';
}> {
	if (isMockMode()) {
		const storefront = MOCK_STOREFRONTS[slug];
		if (!storefront) {
			throw new ApiError(
				`Pharmacy "${slug}" was not found.`,
				404,
				'PHARMACY_NOT_FOUND'
			);
		}
		return { data: storefront, source: 'mock' };
	}

	const data = await apiRequest<StorefrontConfig>(
		`/storefronts/${encodeURIComponent(slug)}`,
		{
			fetchFn
		}
	);
	return { data, source: 'api' };
}

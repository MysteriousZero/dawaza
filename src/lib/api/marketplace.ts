import type {
	MarketplaceHomeData,
	StorefrontConfig,
	StorefrontIdentity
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

export async function getStorefrontIdentity(
	slug: string,
	fetchFn?: typeof fetch
): Promise<{
	data: StorefrontIdentity;
	source: 'mock' | 'api';
}> {
	if (isMockMode()) {
		const storefront = MOCK_STOREFRONTS[slug];
		if (!storefront) {
			throw new ApiError(
				`No pharmacy storefront was found for slug '${slug}'.`,
				404,
				'urn:dawaza:problem:storefront-not-found'
			);
		}
		return {
			data: {
				pharmacyId: storefront.pharmacy.id,
				slug: storefront.pharmacy.slug,
				displayName: storefront.pharmacy.name,
				tagline: storefront.pharmacy.tagline,
				logoUrl: null,
				status: 'ACTIVE',
				isVerified: storefront.pharmacy.isVerified,
				branding: {
					preset: storefront.theme.preset ?? 'teal',
					accentHex: storefront.theme.accentHex ?? null,
					navLinks: [
						{ label: 'Categories', href: '#categories' },
						{ label: 'Contact', href: '#contact' }
					]
				},
				regulatory: {
					licenseNumber: storefront.pharmacy.licenseNumber,
					licensingAuthority: storefront.pharmacy.licensingAuthority,
					supervisingPharmacist: storefront.pharmacy.supervisingPharmacist,
					address: storefront.pharmacy.address,
					operatingHours: storefront.pharmacy.operatingHours
				}
			},
			source: 'mock'
		};
	}

	const data = await apiRequest<StorefrontIdentity>(
		`/storefronts/${encodeURIComponent(slug)}/identity`,
		{ fetchFn }
	);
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

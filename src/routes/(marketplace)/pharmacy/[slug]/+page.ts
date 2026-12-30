import { isMockMode } from '#lib/api/config';
import { toApiError } from '#lib/api/errors';
import {
	getPharmacyStorefront,
	getStorefrontIdentity
} from '#lib/api/marketplace';
import type { StorefrontConfig } from '#lib/types/storefront';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, fetch }) => {
	try {
		const identityResult = await getStorefrontIdentity(params.slug, fetch);

		let storefront: StorefrontConfig | null = null;
		if (isMockMode()) {
			const fullResult = await getPharmacyStorefront(params.slug, fetch);
			storefront = fullResult.data;
		} else {
			// Build StorefrontConfig from the public identity contract until full Phase 3 section endpoints exist
			const id = identityResult.data;
			storefront = {
				pharmacy: {
					id: id.pharmacyId,
					slug: id.slug,
					name: id.displayName,
					tagline: id.tagline,
					licenseNumber: id.regulatory.licenseNumber,
					licensingAuthority: id.regulatory.licensingAuthority,
					supervisingPharmacist: id.regulatory.supervisingPharmacist,
					address: id.regulatory.address,
					phone: '',
					operatingHours: id.regulatory.operatingHours,
					isVerified: id.isVerified
				},
				disclosures: {
					licenseStatement: `Licensed under ${id.regulatory.licensingAuthority} (${id.regulatory.licenseNumber}).`,
					prescriptionNotice:
						'Schedule H / H1 medicines require a valid prescription verified by the supervising pharmacist.',
					emergencyDisclaimer:
						'For medical emergencies, contact local emergency services immediately.'
				},
				theme: {
					preset: id.branding.preset,
					accentHex: id.branding.accentHex ?? undefined
				},
				sections: [
					{
						id: 'overview',
						type: 'pharmacy_intro',
						heading: `Welcome to ${id.displayName}`,
						body: id.tagline || 'Licensed neighbourhood pharmacy on Dawaza.',
						highlights: [
							`Supervising Pharmacist: ${id.regulatory.supervisingPharmacist}`,
							`Operating Hours: ${id.regulatory.operatingHours}`
						]
					}
				]
			};
		}

		return {
			slug: params.slug,
			storefrontIdentity: identityResult.data,
			storefront,
			source: identityResult.source,
			error: null,
			errorStatus: null
		};
	} catch (err) {
		const apiError = toApiError(err);
		return {
			slug: params.slug,
			storefrontIdentity: null,
			storefront: null,
			source: 'api' as const,
			error: apiError.message,
			errorStatus: apiError.status
		};
	}
};

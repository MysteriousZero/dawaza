import { toApiError } from '#lib/api/errors';
import { getPharmacyStorefront } from '#lib/api/marketplace';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, fetch }) => {
	try {
		const result = await getPharmacyStorefront(params.slug, fetch);
		return {
			slug: params.slug,
			storefront: result.data,
			source: result.source,
			error: null
		};
	} catch (err) {
		const apiError = toApiError(err);
		return {
			slug: params.slug,
			storefront: null,
			source: 'api' as const,
			error: apiError.message
		};
	}
};

import { toApiError } from '#lib/api/errors';
import { getMarketplaceHome } from '#lib/api/marketplace';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
	try {
		const result = await getMarketplaceHome(fetch);
		return {
			home: result.data,
			source: result.source,
			error: null
		};
	} catch (err) {
		const apiError = toApiError(err);
		return {
			home: null,
			source: 'api' as const,
			error: apiError.message
		};
	}
};

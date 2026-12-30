import * as publicEnvModule from '$app/env/public';

const DEFAULT_API_BASE_URL = 'http://localhost:8080/api/v1';
const publicEnv = publicEnvModule as Record<string, string | undefined>;

export function getApiBaseUrl(): string {
	const raw = publicEnv.PUBLIC_API_BASE_URL?.trim();
	const candidate = raw && raw.length > 0 ? raw : DEFAULT_API_BASE_URL;
	const normalized = candidate.replace(/\/+$/, '');

	try {
		const parsed = new URL(normalized);
		if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
			throw new Error(`Unsupported protocol: ${parsed.protocol}`);
		}
		return normalized;
	} catch {
		throw new Error(
			`Invalid PUBLIC_API_BASE_URL "${candidate}". Expected an http(s) URL.`
		);
	}
}

export function isMockMode(): boolean {
	return publicEnv.PUBLIC_USE_MOCKS !== 'false';
}

import * as publicEnvModule from '$app/env/public';

const DEFAULT_API_BASE_URL = 'http://localhost:8080/api/v1';
const publicEnv = publicEnvModule as Record<string, string | undefined>;

export function getApiBaseUrl(): string {
	const raw = publicEnv.PUBLIC_API_BASE_URL?.trim();
	return (raw && raw.length > 0 ? raw : DEFAULT_API_BASE_URL).replace(
		/\/+$/,
		''
	);
}

export function isMockMode(): boolean {
	return publicEnv.PUBLIC_USE_MOCKS !== 'false';
}

import { getApiBaseUrl } from './config';
import { ApiError } from './errors';

export interface ApiRequestOptions extends Omit<RequestInit, 'body'> {
	body?: unknown;
	fetchFn?: typeof fetch;
	timeoutMs?: number;
}

export async function apiRequest<T>(
	path: string,
	options: ApiRequestOptions = {}
): Promise<T> {
	const {
		body,
		fetchFn = fetch,
		timeoutMs = 10_000,
		headers: customHeaders,
		...init
	} = options;

	const normalizedPath = path.startsWith('/') ? path : `/${path}`;
	const url = `${getApiBaseUrl()}${normalizedPath}`;

	const headers = new Headers(customHeaders);
	if (body !== undefined && !headers.has('Content-Type')) {
		headers.set('Content-Type', 'application/json');
	}
	if (!headers.has('Accept')) {
		headers.set('Accept', 'application/json');
	}

	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

	try {
		const response = await fetchFn(url, {
			...init,
			headers,
			body: body !== undefined ? JSON.stringify(body) : undefined,
			signal: init.signal ?? controller.signal
		});

		const contentType = response.headers.get('content-type') ?? '';
		const isJson = contentType.includes('application/json');
		const payload: unknown = isJson
			? await response.json()
			: await response.text();

		if (!response.ok) {
			const message =
				typeof payload === 'object' &&
				payload !== null &&
				'message' in payload &&
				typeof payload.message === 'string'
					? payload.message
					: `Request failed with status ${response.status}`;

			const code =
				typeof payload === 'object' &&
				payload !== null &&
				'code' in payload &&
				typeof payload.code === 'string'
					? payload.code
					: 'HTTP_ERROR';

			throw new ApiError(message, response.status, code, payload);
		}

		return payload as T;
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		if (error instanceof DOMException && error.name === 'AbortError') {
			throw new ApiError('Request timed out.', 408, 'TIMEOUT');
		}
		throw new ApiError(
			error instanceof Error
				? error.message
				: 'Failed to reach backend service.',
			503,
			'NETWORK_ERROR'
		);
	} finally {
		clearTimeout(timeoutId);
	}
}

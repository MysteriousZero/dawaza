import { getApiBaseUrl } from './config';
import { ApiError } from './errors';

export interface ApiRequestOptions extends Omit<RequestInit, 'body'> {
	body?: unknown;
	fetchFn?: typeof fetch;
	timeoutMs?: number;
}

const UNSAFE_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

function readCookie(name: string): string | undefined {
	if (typeof document === 'undefined' || !document.cookie) {
		return undefined;
	}
	const prefix = `${name}=`;
	for (const part of document.cookie.split(';')) {
		const trimmed = part.trim();
		if (trimmed.startsWith(prefix)) {
			return decodeURIComponent(trimmed.slice(prefix.length));
		}
	}
	return undefined;
}

function isJsonContentType(contentType: string): boolean {
	const mediaType = contentType.split(';', 1)[0]?.trim().toLowerCase() ?? '';
	return mediaType === 'application/json' || mediaType.endsWith('+json');
}

function extractErrorField(
	payload: unknown,
	keys: readonly string[]
): string | undefined {
	if (typeof payload !== 'object' || payload === null) {
		return undefined;
	}
	const record = payload as Record<string, unknown>;
	for (const key of keys) {
		const value = record[key];
		if (typeof value === 'string' && value.trim().length > 0) {
			return value;
		}
	}
	return undefined;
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
		credentials = 'include',
		...init
	} = options;

	const method = (init.method ?? 'GET').toUpperCase();
	const normalizedPath = path.startsWith('/') ? path : `/${path}`;
	const url = `${getApiBaseUrl()}${normalizedPath}`;

	const headers = new Headers(customHeaders);
	if (body !== undefined && !headers.has('Content-Type')) {
		headers.set('Content-Type', 'application/json');
	}
	if (!headers.has('Accept')) {
		headers.set('Accept', 'application/json, application/problem+json');
	}
	if (UNSAFE_METHODS.has(method) && !headers.has('X-XSRF-TOKEN')) {
		const xsrfToken = readCookie('XSRF-TOKEN');
		if (xsrfToken) {
			headers.set('X-XSRF-TOKEN', xsrfToken);
		}
	}

	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

	try {
		const response = await fetchFn(url, {
			...init,
			method,
			credentials,
			headers,
			body: body !== undefined ? JSON.stringify(body) : undefined,
			signal: init.signal ?? controller.signal
		});

		const contentType = response.headers.get('content-type') ?? '';
		const payload: unknown = isJsonContentType(contentType)
			? await response.json()
			: await response.text();

		if (!response.ok) {
			const message =
				extractErrorField(payload, ['detail', 'message', 'title']) ??
				`Request failed with status ${response.status}`;

			const code = extractErrorField(payload, ['code', 'type']) ?? 'HTTP_ERROR';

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

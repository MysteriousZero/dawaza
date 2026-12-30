import { afterEach, describe, expect, it, vi } from 'vitest';
import { apiRequest } from './client';
import type { ApiError } from './errors';

describe('apiRequest', () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it('sends credentials: include by default', async () => {
		const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(
			new Response(JSON.stringify({ status: 'UP' }), {
				status: 200,
				headers: { 'content-type': 'application/json' }
			})
		);

		const result = await apiRequest<{ status: string }>('/health', {
			fetchFn: mockFetch
		});

		expect(result.status).toBe('UP');
		const [, init] = mockFetch.mock.calls[0];
		expect(init?.credentials).toBe('include');
	});

	it('normalizes RFC 9457 application/problem+json errors into ApiError', async () => {
		const problem = {
			type: 'urn:dawaza:problem:validation-failed',
			title: 'Validation Failed',
			status: 400,
			detail: 'One or more request fields failed validation.',
			errors: { name: 'must not be blank' }
		};
		const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(
			new Response(JSON.stringify(problem), {
				status: 400,
				headers: { 'content-type': 'application/problem+json' }
			})
		);

		await expect(
			apiRequest('/test', { fetchFn: mockFetch })
		).rejects.toMatchObject({
			name: 'ApiError',
			status: 400,
			message: 'One or more request fields failed validation.',
			code: 'urn:dawaza:problem:validation-failed',
			details: problem
		});
	});

	it('attaches X-XSRF-TOKEN header on unsafe methods when cookie is present', async () => {
		vi.stubGlobal('document', { cookie: 'XSRF-TOKEN=csrf-secret-123' });
		const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(
			new Response(JSON.stringify({ ok: true }), {
				status: 200,
				headers: { 'content-type': 'application/json' }
			})
		);

		await apiRequest('/orders', {
			method: 'POST',
			body: { item: 'x' },
			fetchFn: mockFetch
		});

		const [, init] = mockFetch.mock.calls[0];
		const headers = new Headers(init?.headers);
		expect(headers.get('X-XSRF-TOKEN')).toBe('csrf-secret-123');
	});

	it('wraps aborted requests as 408 TIMEOUT ApiError', async () => {
		const mockFetch = vi
			.fn<typeof fetch>()
			.mockRejectedValue(new DOMException('Aborted', 'AbortError'));

		await expect(apiRequest('/health', { fetchFn: mockFetch })).rejects.toEqual(
			expect.objectContaining<Partial<ApiError>>({
				status: 408,
				code: 'TIMEOUT'
			})
		);
	});
});

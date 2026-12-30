import { describe, expect, it } from 'vitest';
import { ApiError, toApiError } from './errors';

describe('ApiError normalization', () => {
	it('preserves existing ApiError instances', () => {
		const original = new ApiError('Not found', 404, 'NOT_FOUND');
		expect(toApiError(original)).toBe(original);
	});

	it('wraps standard Error instances as ApiError', () => {
		const wrapped = toApiError(new Error('Connection refused'));
		expect(wrapped).toBeInstanceOf(ApiError);
		expect(wrapped.status).toBe(500);
		expect(wrapped.message).toBe('Connection refused');
	});
});

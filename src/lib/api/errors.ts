export class ApiError extends Error {
	readonly status: number;
	readonly code: string;
	readonly details?: unknown;

	constructor(
		message: string,
		status = 500,
		code = 'API_ERROR',
		details?: unknown
	) {
		super(message);
		this.name = 'ApiError';
		this.status = status;
		this.code = code;
		this.details = details;
	}
}

export function toApiError(err: unknown): ApiError {
	if (err instanceof ApiError) {
		return err;
	}
	if (err instanceof Error) {
		return new ApiError(err.message, 500, 'NETWORK_OR_UNKNOWN_ERROR');
	}
	return new ApiError('An unexpected error occurred.', 500, 'UNKNOWN_ERROR');
}

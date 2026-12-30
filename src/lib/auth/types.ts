export type UserRole =
	'CUSTOMER' | 'PHARMACY_OWNER' | 'PHARMACIST' | 'PLATFORM_ADMIN';

export interface AuthUser {
	id: string;
	name: string;
	email: string;
	role: UserRole;
	pharmacySlug?: string;
}

export interface AuthSession {
	user: AuthUser | null;
	authenticated: boolean;
}

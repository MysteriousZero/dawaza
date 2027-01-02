import { describe, expect, it } from 'vitest';
import {
	getPharmacyMonogram,
	isSafeImageUrl,
	isSafeStorefrontHref,
	isValidHexColor,
	resolveStorefrontThemeStyle
} from './theme';

describe('storefront theme and branding helpers', () => {
	it('accepts valid 6-digit hex colors', () => {
		expect(isValidHexColor('#0f766e')).toBe(true);
		expect(isValidHexColor('javascript:alert(1)')).toBe(false);
	});

	it('falls back to preset palette when accentHex is invalid', () => {
		const style = resolveStorefrontThemeStyle({
			preset: 'indigo',
			accentHex: 'red; position: fixed'
		});
		expect(style).toContain('--storefront-accent: #4338ca');
	});

	it('validates safe image URLs and storefront navigation hrefs', () => {
		expect(isSafeImageUrl('https://cdn.dawaza.in/logo.png')).toBe(true);
		expect(isSafeImageUrl('javascript:alert(1)')).toBe(false);
		expect(isSafeImageUrl('data:image/svg+xml,<svg/>')).toBe(false);

		expect(isSafeStorefrontHref('#categories')).toBe(true);
		expect(isSafeStorefrontHref('/pharmacy/sharma-medical/offers')).toBe(true);
		expect(isSafeStorefrontHref('https://evil.example.com')).toBe(false);
		expect(isSafeStorefrontHref('javascript:alert(1)')).toBe(false);
	});

	it('computes accessible fallback monograms', () => {
		expect(getPharmacyMonogram('Sharma Medical')).toBe('SM');
		expect(getPharmacyMonogram('Apollo')).toBe('AP');
		expect(getPharmacyMonogram('')).toBe('RX');
	});
});

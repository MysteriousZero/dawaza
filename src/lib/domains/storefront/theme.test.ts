import { describe, expect, it } from 'vitest';
import {
	isValidHexColor,
	resolveStorefrontPalette,
	resolveStorefrontThemeStyle
} from './theme';

describe('storefront theme validation', () => {
	it('accepts valid 6-digit hex colors and rejects unsafe values', () => {
		expect(isValidHexColor('#0F766E')).toBe(true);
		expect(isValidHexColor('#4338ca')).toBe(true);
		expect(isValidHexColor('red')).toBe(false);
		expect(isValidHexColor('#fff; background: url(x)')).toBe(false);
		expect(isValidHexColor(undefined)).toBe(false);
	});

	it('falls back to Deep Teal preset when config is missing or invalid', () => {
		const palette = resolveStorefrontPalette(undefined);
		expect(palette.accent).toBe('#0f766e');

		const invalidHexPalette = resolveStorefrontPalette({
			preset: 'indigo',
			accentHex: 'javascript:alert(1)'
		});
		expect(invalidHexPalette.accent).toBe('#4338ca');
	});

	it('builds controlled CSS custom properties string', () => {
		const style = resolveStorefrontThemeStyle({
			preset: 'emerald',
			accentHex: '#115E59'
		});
		expect(style).toContain('--storefront-accent: #115e59');
		expect(style).toContain('--storefront-accent-soft: #ecfdf5');
	});
});

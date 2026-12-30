export interface PharmacySummary {
	id: string;
	slug: string;
	name: string;
	tagline: string;
	city: string;
	rating: number;
	reviewCount: number;
	isVerified: boolean;
	deliveryEstimate: string;
	accentPreset: StorefrontThemePreset;
}

export interface PharmacyIdentity {
	id: string;
	slug: string;
	name: string;
	tagline: string;
	licenseNumber: string;
	licensingAuthority: string;
	supervisingPharmacist: string;
	address: string;
	phone: string;
	operatingHours: string;
	isVerified: boolean;
}

export interface RegulatoryDisclosure {
	licenseStatement: string;
	prescriptionNotice: string;
	emergencyDisclaimer: string;
}

export type StorefrontThemePreset =
	'teal' | 'emerald' | 'indigo' | 'amber' | 'slate';

export interface StorefrontThemeConfig {
	preset?: StorefrontThemePreset;
	accentHex?: string;
}

export interface ProductSummary {
	id: string;
	name: string;
	brand: string;
	packSize: string;
	priceInr: number;
	mrpInr?: number;
	category: string;
	requiresPrescription: boolean;
	inStock: boolean;
}

export interface CategorySummary {
	id: string;
	name: string;
	itemCount: number;
}

export type StorefrontSection =
	| {
			id: string;
			type: 'hero_banner';
			title: string;
			subtitle: string;
			ctaLabel: string;
			badgeText?: string;
	  }
	| {
			id: string;
			type: 'promo_banner';
			headline: string;
			description: string;
			promoCode?: string;
	  }
	| {
			id: string;
			type: 'featured_products';
			heading: string;
			products: ProductSummary[];
	  }
	| {
			id: string;
			type: 'category_grid';
			heading: string;
			categories: CategorySummary[];
	  }
	| {
			id: string;
			type: 'pharmacy_intro';
			heading: string;
			body: string;
			highlights: string[];
	  }
	| {
			id: string;
			type: 'contact_location';
			heading: string;
			address: string;
			phone: string;
			hours: string;
	  };

export interface StorefrontConfig {
	pharmacy: PharmacyIdentity;
	disclosures: RegulatoryDisclosure;
	theme: StorefrontThemeConfig;
	sections: StorefrontSection[];
}

export interface MarketplaceHomeData {
	featuredPharmacies: PharmacySummary[];
	trendingProducts: ProductSummary[];
	categories: CategorySummary[];
}

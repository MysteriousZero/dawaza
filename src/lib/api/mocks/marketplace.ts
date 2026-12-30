import type {
	MarketplaceHomeData,
	StorefrontConfig
} from '#lib/types/storefront';

/**
 * TEMPORARY MOCK DATA (Phase 1)
 * Replace with Spring Boot REST API responses once backend endpoints are available.
 */
export const MOCK_MARKETPLACE_HOME: MarketplaceHomeData = {
	featuredPharmacies: [
		{
			id: 'pharm-1',
			slug: 'sharma-medical',
			name: 'Sharma Medical & Wellness',
			tagline: '24/7 neighbourhood dispensing & chronic care specialists',
			city: 'Bengaluru',
			rating: 4.9,
			reviewCount: 412,
			isVerified: true,
			deliveryEstimate: '35-45 mins',
			accentPreset: 'teal'
		},
		{
			id: 'pharm-2',
			slug: 'carewell-chemists',
			name: 'Carewell Chemists',
			tagline: 'Trusted family pharmacy, baby care & diagnostics essentials',
			city: 'Mumbai',
			rating: 4.8,
			reviewCount: 289,
			isVerified: true,
			deliveryEstimate: '40-60 mins',
			accentPreset: 'indigo'
		}
	],
	trendingProducts: [
		{
			id: 'prod-1',
			name: 'Dolo 650mg Tablet',
			brand: 'Micro Labs',
			packSize: 'Strip of 15 tablets',
			priceInr: 30.5,
			mrpInr: 33.9,
			category: 'Fever & Pain',
			requiresPrescription: false,
			inStock: true
		},
		{
			id: 'prod-2',
			name: 'Shelcal 500mg Calcium + Vitamin D3',
			brand: 'Torrent Pharma',
			packSize: 'Strip of 15 tablets',
			priceInr: 131.0,
			mrpInr: 145.0,
			category: 'Vitamins & Supplements',
			requiresPrescription: false,
			inStock: true
		},
		{
			id: 'prod-3',
			name: 'Accu-Chek Active Blood Glucose Strips',
			brand: 'Roche Diabetes Care',
			packSize: 'Box of 50 strips',
			priceInr: 975.0,
			mrpInr: 1125.0,
			category: 'Diabetes Care',
			requiresPrescription: false,
			inStock: true
		},
		{
			id: 'prod-4',
			name: 'Augmentin 625 Duo Tablet',
			brand: 'GSK',
			packSize: 'Strip of 10 tablets',
			priceInr: 201.0,
			mrpInr: 223.0,
			category: 'Prescription Care',
			requiresPrescription: true,
			inStock: true
		}
	],
	categories: [
		{ id: 'cat-1', name: 'Fever & Pain', itemCount: 140 },
		{ id: 'cat-2', name: 'Diabetes Care', itemCount: 95 },
		{ id: 'cat-3', name: 'Heart & BP', itemCount: 118 },
		{ id: 'cat-4', name: 'Vitamins & Nutrition', itemCount: 210 },
		{ id: 'cat-5', name: 'Skin & Derma', itemCount: 164 },
		{ id: 'cat-6', name: 'Mother & Baby', itemCount: 88 }
	]
};

export const MOCK_STOREFRONTS: Record<string, StorefrontConfig> = {
	'sharma-medical': {
		pharmacy: {
			id: 'pharm-1',
			slug: 'sharma-medical',
			name: 'Sharma Medical & Wellness',
			tagline: 'Licensed neighbourhood dispensing & chronic care specialists',
			licenseNumber: 'KA-BNG-2021-048291',
			licensingAuthority: 'Karnataka State Drugs Control Department',
			supervisingPharmacist: 'R. K. Sharma, M.Pharm',
			address: '42, 12th Main Road, Indiranagar, Bengaluru 560038',
			phone: '+91 80 4123 7890',
			operatingHours: 'Open daily, 08:00 AM - 11:00 PM',
			isVerified: true
		},
		disclosures: {
			licenseStatement:
				'Dispensed exclusively by licensed pharmacists under Form 20/21 retail drug license KA-BNG-2021-048291.',
			prescriptionNotice:
				'Schedule H / H1 medicines require a valid registered medical practitioner prescription prior to dispatch.',
			emergencyDisclaimer:
				'Dawaza and partner pharmacies do not provide emergency medical services. In a medical emergency, contact local emergency services immediately.'
		},
		theme: {
			preset: 'teal'
		},
		sections: [
			{
				id: 'sec-hero',
				type: 'hero_banner',
				badgeText: 'Trusted since 1998',
				title: 'Fast, pharmacist-verified medicines from Indiranagar',
				subtitle:
					'Browse daily wellness essentials, diabetes monitoring, and chronic care refills with transparent pricing.',
				ctaLabel: 'Browse Catalogue'
			},
			{
				id: 'sec-promo',
				type: 'promo_banner',
				headline: 'Flat 10% off monthly chronic care refills',
				description: 'Applicable on verified refill orders above ₹999.',
				promoCode: 'SHARMA10'
			},
			{
				id: 'sec-cats',
				type: 'category_grid',
				heading: 'Shop by Health Need',
				categories: MOCK_MARKETPLACE_HOME.categories.slice(0, 4)
			},
			{
				id: 'sec-products',
				type: 'featured_products',
				heading: 'Popular at Sharma Medical',
				products: MOCK_MARKETPLACE_HOME.trendingProducts
			},
			{
				id: 'sec-intro',
				type: 'pharmacy_intro',
				heading: 'About Sharma Medical & Wellness',
				body: 'Serving Indiranagar families for over two decades with temperature-controlled storage, batch-verified stock, and direct pharmacist consultation.',
				highlights: [
					'Cold-chain insulin & biologic storage',
					'Batch-verified authentic sourcing',
					'Direct pharmacist counselling'
				]
			},
			{
				id: 'sec-contact',
				type: 'contact_location',
				heading: 'Store Location & Hours',
				address: '42, 12th Main Road, Indiranagar, Bengaluru 560038',
				phone: '+91 80 4123 7890',
				hours: 'Mon - Sun: 08:00 AM - 11:00 PM'
			}
		]
	},
	'carewell-chemists': {
		pharmacy: {
			id: 'pharm-2',
			slug: 'carewell-chemists',
			name: 'Carewell Chemists',
			tagline: 'Trusted family pharmacy, baby care & diagnostics essentials',
			licenseNumber: 'MH-MUM-2019-112044',
			licensingAuthority: 'Maharashtra FDA',
			supervisingPharmacist: 'Ananya Deshmukh, B.Pharm',
			address: '14, Hill Road, Bandra West, Mumbai 400050',
			phone: '+91 22 2640 5511',
			operatingHours: 'Mon - Sat: 08:30 AM - 10:30 PM',
			isVerified: true
		},
		disclosures: {
			licenseStatement:
				'Dispensed exclusively by licensed pharmacists under retail drug license MH-MUM-2019-112044.',
			prescriptionNotice:
				'Prescription-only medicines are verified by a registered pharmacist before fulfilment.',
			emergencyDisclaimer:
				'Not for emergency medical care. Seek immediate hospital care for urgent symptoms.'
		},
		theme: {
			preset: 'indigo'
		},
		sections: [
			{
				id: 'sec-hero',
				type: 'hero_banner',
				badgeText: 'Bandra West Neighbourhood Partner',
				title: 'Family healthcare, baby essentials & daily wellness',
				subtitle:
					'Curated mother & baby care, dermatology, and everyday OTC products delivered from our Bandra West counter.',
				ctaLabel: 'Explore Products'
			},
			{
				id: 'sec-products',
				type: 'featured_products',
				heading: 'Featured Essentials',
				products: MOCK_MARKETPLACE_HOME.trendingProducts.slice(0, 3)
			},
			{
				id: 'sec-contact',
				type: 'contact_location',
				heading: 'Visit Carewell Chemists',
				address: '14, Hill Road, Bandra West, Mumbai 400050',
				phone: '+91 22 2640 5511',
				hours: 'Mon - Sat: 08:30 AM - 10:30 PM'
			}
		]
	}
};

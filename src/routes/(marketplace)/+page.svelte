<script lang="ts">
import {
	ArrowRight,
	CheckCircle2,
	ShieldCheck,
	Sparkles,
	Truck
} from 'lucide-svelte';
import { Badge, Card, StateFeedback } from '#lib/components/ui';
import PharmacyCard from '#lib/domains/marketplace/PharmacyCard.svelte';
import ProductCard from '#lib/domains/marketplace/ProductCard.svelte';
import { resolve } from '$app/paths';
import type { PageProps } from './$types';

let { data }: PageProps = $props();
</script>

<div class="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6 lg:px-8">
	<!-- Commerce Hero -->
	<section
		class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--color-brand-800)] via-[var(--color-brand-700)] to-teal-600 px-6 py-12 text-white shadow-sm sm:px-10 sm:py-16"
	>
		<div class="max-w-2xl">
			<div
				class="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium"
			>
				<ShieldCheck class="h-3.5 w-3.5" aria-hidden="true" />
				<span>100% Licensed Neighbourhood Pharmacies</span>
				{#if data.source === 'mock'}
					<span class="rounded-full bg-amber-300/20 px-2 py-0.5 text-[11px] text-amber-100">
						Mock Preview
					</span>
				{/if}
			</div>

			<h1 class="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
				Trusted medicines & wellness, direct from local pharmacies
			</h1>
			<p class="mt-4 text-sm leading-relaxed text-teal-50 sm:text-base">
				Discover verified independent pharmacies, explore their custom storefronts, and browse
				everyday healthcare essentials with clear regulatory transparency.
			</p>

			<div class="mt-7 flex flex-wrap gap-3">
				<a
					href={resolve('/(marketplace)/pharmacy/[slug]', { slug: 'sharma-medical' })}
					class="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[var(--color-brand-800)] shadow-xs transition-colors hover:bg-teal-50"
				>
					Explore Sharma Medical
					<ArrowRight class="h-4 w-4" aria-hidden="true" />
				</a>
				<a
					href={resolve('/(portal)/portal')}
					class="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
				>
					Pharmacy Owner Portal
				</a>
			</div>
		</div>

		<div class="mt-10 grid gap-3 border-t border-white/15 pt-6 text-xs sm:grid-cols-3">
			<div class="flex items-center gap-2 text-teal-50">
				<CheckCircle2 class="h-4 w-4 shrink-0 text-teal-200" aria-hidden="true" />
				<span>Verified retail drug licenses on every storefront</span>
			</div>
			<div class="flex items-center gap-2 text-teal-50">
				<Truck class="h-4 w-4 shrink-0 text-teal-200" aria-hidden="true" />
				<span>Fast neighbourhood dispatch from local counters</span>
			</div>
			<div class="flex items-center gap-2 text-teal-50">
				<Sparkles class="h-4 w-4 shrink-0 text-teal-200" aria-hidden="true" />
				<span>Config-driven branded pharmacy homepages</span>
			</div>
		</div>
	</section>

	{#if data.error}
		<StateFeedback
			status="error"
			title="Unable to load marketplace catalogue"
			description={data.error}
		/>
	{:else if !data.home}
		<StateFeedback
			status="loading"
			title="Loading marketplace"
			description="Fetching verified pharmacies and products..."
		/>
	{:else}
		<!-- Categories -->
		<section aria-labelledby="categories-heading">
			<div class="flex items-center justify-between">
				<h2 id="categories-heading" class="text-lg font-bold text-slate-900">
					Browse by Health Category
				</h2>
				<Badge variant="neutral">{data.home.categories.length} categories</Badge>
			</div>
			<div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
				{#each data.home.categories as category (category.id)}
					<Card padding="sm" class="transition-colors hover:border-[var(--color-brand-600)]">
						<p class="text-sm font-semibold text-slate-900">{category.name}</p>
						<p class="mt-1 text-xs text-slate-500">{category.itemCount} items</p>
					</Card>
				{/each}
			</div>
		</section>

		<!-- Featured Pharmacies -->
		<section aria-labelledby="pharmacies-heading">
			<div class="flex items-center justify-between">
				<div>
					<h2 id="pharmacies-heading" class="text-lg font-bold text-slate-900">
						Featured Partner Pharmacies
					</h2>
					<p class="text-sm text-slate-600">
						Each pharmacy operates a config-driven storefront on the shared Dawaza platform.
					</p>
				</div>
			</div>
			<div class="mt-4 grid gap-5 md:grid-cols-2">
				{#each data.home.featuredPharmacies as pharmacy (pharmacy.id)}
					<PharmacyCard {pharmacy} />
				{/each}
			</div>
		</section>

		<!-- Trending Products -->
		<section aria-labelledby="products-heading">
			<div class="flex items-center justify-between">
				<div>
					<h2 id="products-heading" class="text-lg font-bold text-slate-900">
						Popular Medicines & Wellness
					</h2>
					<p class="text-sm text-slate-600">
						Catalogue preview — cart and checkout will be added in a later milestone.
					</p>
				</div>
			</div>
			<div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{#each data.home.trendingProducts as product (product.id)}
					<ProductCard {product} />
				{/each}
			</div>
		</section>
	{/if}
</div>

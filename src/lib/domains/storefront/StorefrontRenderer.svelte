<script lang="ts">
import { CheckCircle2, Clock, MapPin, Phone, Tag } from 'lucide-svelte';
import { Badge, Card, StateFeedback } from '#lib/components/ui';
import ProductCard from '#lib/domains/marketplace/ProductCard.svelte';
import type { StorefrontSection } from '#lib/types/storefront';

interface Props {
	sections: StorefrontSection[];
}

let { sections }: Props = $props();
</script>

{#if sections.length === 0}
	<StateFeedback
		status="empty"
		title="No storefront sections configured yet"
		description="This pharmacy is currently setting up its custom storefront layout."
	/>
{:else}
	<div class="space-y-8">
		{#each sections as section (section.id)}
			{#if section.type === 'hero_banner'}
				<section
					class="rounded-3xl border px-6 py-10 sm:px-10 sm:py-14"
					style="background-color: var(--storefront-accent-soft); border-color: var(--storefront-accent-border);"
				>
					{#if section.badgeText}
						<span
							class="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
							style="background-color: var(--storefront-accent); color: var(--storefront-accent-foreground);"
						>
							{section.badgeText}
						</span>
					{/if}
					<h2 class="mt-4 max-w-2xl text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
						{section.title}
					</h2>
					<p class="mt-3 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">
						{section.subtitle}
					</p>
					<div class="mt-6">
						<a
							href="#storefront-catalogue"
							class="inline-flex items-center rounded-xl px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
							style="background-color: var(--storefront-accent); color: var(--storefront-accent-foreground);"
						>
							{section.ctaLabel}
						</a>
					</div>
				</section>
			{:else if section.type === 'promo_banner'}
				<section
					class="flex flex-col justify-between gap-4 rounded-2xl px-6 py-5 text-white sm:flex-row sm:items-center"
					style="background-color: var(--storefront-accent);"
				>
					<div>
						<h2 class="text-base font-bold sm:text-lg">{section.headline}</h2>
						<p class="mt-0.5 text-sm opacity-90">{section.description}</p>
					</div>
					{#if section.promoCode}
						<div
							class="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-semibold tracking-wider uppercase"
						>
							<Tag class="h-3.5 w-3.5" aria-hidden="true" />
							Code: {section.promoCode}
						</div>
					{/if}
				</section>
			{:else if section.type === 'category_grid'}
				<section>
					<h2 class="text-lg font-bold text-slate-900">{section.heading}</h2>
					<div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
						{#each section.categories as cat (cat.id)}
							<Card padding="sm" class="transition-colors hover:border-slate-300">
								<p class="text-sm font-semibold text-slate-900">{cat.name}</p>
								<p class="mt-1 text-xs text-slate-500">{cat.itemCount} products</p>
							</Card>
						{/each}
					</div>
				</section>
			{:else if section.type === 'featured_products'}
				<section id="storefront-catalogue">
					<div class="flex items-center justify-between">
						<h2 class="text-lg font-bold text-slate-900">{section.heading}</h2>
						<Badge variant="neutral">{section.products.length} items</Badge>
					</div>
					<div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
						{#each section.products as product (product.id)}
							<ProductCard {product} />
						{/each}
					</div>
				</section>
			{:else if section.type === 'pharmacy_intro'}
				<Card padding="lg">
					<h2 class="text-lg font-bold text-slate-900">{section.heading}</h2>
					<p class="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">{section.body}</p>
					{#if section.highlights.length > 0}
						<ul class="mt-4 grid gap-2 sm:grid-cols-3">
							{#each section.highlights as item (item)}
								<li class="flex items-center gap-2 text-sm text-slate-800">
									<CheckCircle2
										class="h-4 w-4 shrink-0"
										style="color: var(--storefront-accent);"
										aria-hidden="true"
									/>
									<span>{item}</span>
								</li>
							{/each}
						</ul>
					{/if}
				</Card>
			{:else if section.type === 'contact_location'}
				<Card padding="md">
					<h2 class="text-lg font-bold text-slate-900">{section.heading}</h2>
					<div class="mt-4 grid gap-4 text-sm text-slate-700 sm:grid-cols-3">
						<div class="flex items-start gap-2.5">
							<MapPin class="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
							<span>{section.address}</span>
						</div>
						<div class="flex items-start gap-2.5">
							<Phone class="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
							<span>{section.phone}</span>
						</div>
						<div class="flex items-start gap-2.5">
							<Clock class="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
							<span>{section.hours}</span>
						</div>
					</div>
				</Card>
			{/if}
		{/each}
	</div>
{/if}

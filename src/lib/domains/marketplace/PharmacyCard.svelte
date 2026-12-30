<script lang="ts">
import { ArrowRight, Clock, MapPin, ShieldCheck, Star } from 'lucide-svelte';
import { Badge, Card } from '#lib/components/ui';
import type { PharmacySummary } from '#lib/types/storefront';
import { resolve } from '$app/paths';

interface Props {
	pharmacy: PharmacySummary;
}

let { pharmacy }: Props = $props();
</script>

<Card padding="md" class="flex h-full flex-col justify-between transition-shadow hover:shadow-md">
	<div>
		<div class="flex items-start justify-between gap-3">
			<div>
				<h3 class="text-base font-semibold text-slate-900">{pharmacy.name}</h3>
				<p class="mt-1 text-sm text-slate-600">{pharmacy.tagline}</p>
			</div>
			{#if pharmacy.isVerified}
				<Badge variant="success">
					<ShieldCheck class="h-3.5 w-3.5" aria-hidden="true" />
					Licensed
				</Badge>
			{/if}
		</div>

		<div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
			<span class="inline-flex items-center gap-1">
				<MapPin class="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
				{pharmacy.city}
			</span>
			<span class="inline-flex items-center gap-1">
				<Clock class="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
				{pharmacy.deliveryEstimate}
			</span>
			<span class="inline-flex items-center gap-1 font-medium text-slate-800">
				<Star class="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
				{pharmacy.rating.toFixed(1)} ({pharmacy.reviewCount})
			</span>
		</div>
	</div>

	<div class="mt-5 border-t border-slate-100 pt-4">
		<a
			href={resolve('/(marketplace)/pharmacy/[slug]', { slug: pharmacy.slug })}
			class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-brand-700)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-brand-800)]"
		>
			Visit Storefront
			<ArrowRight class="h-4 w-4" aria-hidden="true" />
		</a>
	</div>
</Card>

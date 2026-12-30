<script lang="ts">
import { FileText, Package } from 'lucide-svelte';
import { Badge, Card } from '#lib/components/ui';
import type { ProductSummary } from '#lib/types/storefront';

interface Props {
	product: ProductSummary;
}

let { product }: Props = $props();

const discountPercent = $derived(
	product.mrpInr && product.mrpInr > product.priceInr
		? Math.round(((product.mrpInr - product.priceInr) / product.mrpInr) * 100)
		: 0
);
</script>

<Card padding="sm" class="flex h-full flex-col justify-between transition-shadow hover:shadow-md">
	<div>
		<div
			class="mb-3 flex aspect-[4/3] items-center justify-center rounded-xl bg-slate-50 text-slate-300"
		>
			<Package class="h-10 w-10" aria-hidden="true" />
		</div>

		<div class="mb-2 flex flex-wrap items-center gap-1.5">
			<Badge variant="neutral">{product.category}</Badge>
			{#if product.requiresPrescription}
				<Badge variant="info">
					<FileText class="h-3 w-3" aria-hidden="true" />
					Rx Required
				</Badge>
			{/if}
		</div>

		<h3 class="line-clamp-2 text-sm font-semibold text-slate-900">{product.name}</h3>
		<p class="mt-0.5 text-xs text-slate-500">{product.brand} · {product.packSize}</p>
	</div>

	<div class="mt-4 flex items-end justify-between border-t border-slate-100 pt-3">
		<div>
			<div class="flex items-baseline gap-1.5">
				<span class="text-base font-bold text-slate-900">₹{product.priceInr.toFixed(2)}</span>
				{#if product.mrpInr && product.mrpInr > product.priceInr}
					<span class="text-xs text-slate-400 line-through">₹{product.mrpInr.toFixed(2)}</span>
				{/if}
			</div>
			{#if discountPercent > 0}
				<span class="text-xs font-medium text-emerald-700">{discountPercent}% off</span>
			{/if}
		</div>

		<span
			class="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
			title="Cart & checkout arrive in a later milestone"
		>
			{product.inStock ? 'In stock' : 'Out of stock'}
		</span>
	</div>
</Card>

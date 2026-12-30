<script lang="ts">
import { ArrowLeft } from 'lucide-svelte';
import { Badge, StateFeedback } from '#lib/components/ui';
import StorefrontShell from '#lib/domains/storefront/StorefrontShell.svelte';
import { resolve } from '$app/paths';
import type { PageProps } from './$types';

let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>
		{data.storefront ? `${data.storefront.pharmacy.name} — Dawaza` : 'Storefront — Dawaza'}
	</title>
</svelte:head>

<div class="border-b border-slate-200 bg-slate-50">
	<div
		class="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 text-xs text-slate-600 sm:px-6 lg:px-8"
	>
		<a
			href={resolve('/(marketplace)')}
			class="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-[var(--color-brand-700)]"
		>
			<ArrowLeft class="h-3.5 w-3.5" aria-hidden="true" />
			Back to Dawaza Marketplace
		</a>

		{#if data.source === 'mock'}
			<Badge variant="warning">Temporary Mock Storefront</Badge>
		{/if}
	</div>
</div>

{#if data.error}
	<div class="mx-auto max-w-3xl px-4 py-12 sm:px-6">
		<StateFeedback status="error" title="Storefront not available" description={data.error}>
			{#snippet action()}
				<a
					href={resolve('/(marketplace)')}
					class="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-brand-700)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--color-brand-800)]"
				>
					Return to Marketplace
				</a>
			{/snippet}
		</StateFeedback>
	</div>
{:else if !data.storefront}
	<div class="mx-auto max-w-3xl px-4 py-12 sm:px-6">
		<StateFeedback
			status="loading"
			title="Loading pharmacy storefront"
			description="Preparing storefront configuration..."
		/>
	</div>
{:else}
	<StorefrontShell config={data.storefront} />
{/if}

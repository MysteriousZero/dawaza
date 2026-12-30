<script lang="ts">
import { ArrowLeft } from 'lucide-svelte';
import { Badge, StateFeedback } from '#lib/components/ui';
import StorefrontShell from '#lib/domains/storefront/StorefrontShell.svelte';
import { resolve } from '$app/paths';
import type { PageProps } from './$types';

let { data }: PageProps = $props();

const errorTitle = $derived(
	data.errorStatus === 503
		? 'Pharmacy storefront unavailable'
		: data.errorStatus === 404
			? 'Pharmacy not found'
			: 'Unable to load storefront'
);
</script>

<svelte:head>
	<title>
		{data.storefrontIdentity
			? `${data.storefrontIdentity.displayName} — Dawaza`
			: 'Storefront — Dawaza'}
	</title>
</svelte:head>

{#if data.source === 'mock' && data.storefront}
	<div class="border-b border-slate-200 bg-slate-50">
		<div
			class="mx-auto flex max-w-7xl items-center justify-end px-4 py-2 text-xs text-slate-600 sm:px-6 lg:px-8"
		>
			<Badge variant="warning">Mock Storefront Mode</Badge>
		</div>
	</div>
{/if}

{#if data.error}
	<div class="mx-auto max-w-3xl px-4 py-12 sm:px-6">
		<StateFeedback status="error" title={errorTitle} description={data.error}>
			{#snippet action()}
				<a
					href={resolve('/(marketplace)')}
					class="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-brand-700)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--color-brand-800)]"
				>
					<ArrowLeft class="h-4 w-4" aria-hidden="true" />
					Return to Dawaza Marketplace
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

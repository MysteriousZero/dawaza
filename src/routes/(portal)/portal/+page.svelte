<script lang="ts">
import { ExternalLink, Paintbrush, ShieldCheck } from 'lucide-svelte';
import { Badge, Button, Card, Dialog, StateFeedback } from '#lib/components/ui';
import { resolve } from '$app/paths';

let architectureModalOpen = $state(false);
</script>

<svelte:head>
	<title>Pharmacy Portal — Dawaza</title>
</svelte:head>

<div class="mx-auto max-w-5xl space-y-6">
	<div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
		<div>
			<h1 class="text-2xl font-bold tracking-tight text-slate-900">Pharmacy Owner Portal</h1>
			<p class="mt-1 text-sm text-slate-600">
				Independent dashboard shell for managing your storefront, catalogue, and orders.
			</p>
		</div>

		<div class="flex flex-wrap gap-2.5">
			<a
				href={resolve('/(marketplace)/pharmacy/[slug]', { slug: 'sharma-medical' })}
				class="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
			>
				View Sample Storefront
				<ExternalLink class="h-3.5 w-3.5" aria-hidden="true" />
			</a>
			<Button onclick={() => (architectureModalOpen = true)}>
				<Paintbrush class="h-4 w-4" aria-hidden="true" />
				Storefront Builder Info
			</Button>
		</div>
	</div>

	<div class="grid gap-4 sm:grid-cols-3">
		<Card padding="md">
			<div class="flex items-center justify-between">
				<span class="text-xs font-medium text-slate-500">Storefront Engine</span>
				<Badge variant="success">Foundation Ready</Badge>
			</div>
			<p class="mt-2 text-sm font-semibold text-slate-900">Shared Config Renderer</p>
			<p class="mt-1 text-xs text-slate-600">
				Draft/publish builder and component pricing will connect in Phase 3.
			</p>
		</Card>

		<Card padding="md">
			<div class="flex items-center justify-between">
				<span class="text-xs font-medium text-slate-500">Authentication</span>
				<Badge variant="warning">Phase 2</Badge>
			</div>
			<p class="mt-2 text-sm font-semibold text-slate-900">Role-Based Access</p>
			<p class="mt-1 text-xs text-slate-600">
				Spring Boot session/JWT integration for PHARMACY_OWNER accounts.
			</p>
		</Card>

		<Card padding="md">
			<div class="flex items-center justify-between">
				<span class="text-xs font-medium text-slate-500">Compliance</span>
				<Badge variant="info">Protected</Badge>
			</div>
			<p class="mt-2 text-sm font-semibold text-slate-900">Mandatory Disclosures</p>
			<p class="mt-1 text-xs text-slate-600">
				Identity & drug license disclosures cannot be disabled by storefront customisation.
			</p>
		</Card>
	</div>

	<StateFeedback
		status="empty"
		title="Portal modules connect in Phase 2+"
		description="No pharmacy account is signed in yet. Backend endpoints for inventory, orders, and the homepage builder will be wired in upcoming milestones."
	/>
</div>

<Dialog
	bind:open={architectureModalOpen}
	title="Storefront Customisation Architecture"
	description="How pharmacy homepage customisation is structured in Dawaza."
>
	<div class="space-y-3 text-sm text-slate-600">
		<div class="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3">
			<ShieldCheck class="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-700)]" />
			<p>
				Mandatory pharmacy identity and regulatory disclosures are rendered outside the optional
				component catalogue and cannot be hidden.
			</p>
		</div>
		<p>
			In Phase 3, owners will be able to add, remove, reorder, preview, save drafts, and publish
			approved storefront sections backed by Spring Boot component pricing.
		</p>
	</div>
</Dialog>

<script lang="ts">
import { Badge, Card, StateFeedback } from '#lib/components/ui';
</script>

<svelte:head>
	<title>Platform Admin — Dawaza</title>
</svelte:head>

<div class="mx-auto max-w-5xl space-y-6">
	<div>
		<h1 class="text-2xl font-bold tracking-tight text-slate-900">Platform Administration</h1>
		<p class="mt-1 text-sm text-slate-600">
			Logically isolated governance shell for pharmacy onboarding, component pricing, and compliance
			oversight.
		</p>
	</div>

	<div class="grid gap-4 sm:grid-cols-3">
		<Card padding="md">
			<div class="flex items-center justify-between">
				<span class="text-xs font-medium text-slate-500">Onboarding</span>
				<Badge variant="neutral">Phase 5</Badge>
			</div>
			<p class="mt-2 text-sm font-semibold text-slate-900">Pharmacy Verification</p>
			<p class="mt-1 text-xs text-slate-600">
				Review drug licenses, supervising pharmacists, and storefront activation.
			</p>
		</Card>

		<Card padding="md">
			<div class="flex items-center justify-between">
				<span class="text-xs font-medium text-slate-500">Monetisation</span>
				<Badge variant="neutral">Phase 3</Badge>
			</div>
			<p class="mt-2 text-sm font-semibold text-slate-900">Component Catalogue</p>
			<p class="mt-1 text-xs text-slate-600">
				Manage optional storefront section availability and backend-driven pricing.
			</p>
		</Card>

		<Card padding="md">
			<div class="flex items-center justify-between">
				<span class="text-xs font-medium text-slate-500">Access Control</span>
				<Badge variant="warning">Phase 2</Badge>
			</div>
			<p class="mt-2 text-sm font-semibold text-slate-900">Admin RBAC</p>
			<p class="mt-1 text-xs text-slate-600">
				Enforced via Spring Boot authentication and PLATFORM_ADMIN role claims.
			</p>
		</Card>
	</div>

	<StateFeedback
		status="empty"
		title="Administration workflows pending backend APIs"
		description="This shell establishes the independent admin route group and layout. Live pharmacy and catalogue management will connect once Spring Boot admin endpoints are available."
	/>
</div>

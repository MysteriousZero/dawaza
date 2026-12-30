<script lang="ts">
import {
	Menu,
	Pill,
	Search,
	ShieldCheck,
	ShoppingBag,
	Store,
	X
} from 'lucide-svelte';
import type { Snippet } from 'svelte';
import { Badge, Input } from '#lib/components/ui';
import { resolve } from '$app/paths';

interface Props {
	children: Snippet;
}

let { children }: Props = $props();
let mobileMenuOpen = $state(false);
let searchQuery = $state('');
</script>

<div class="flex min-h-screen flex-col bg-[var(--color-surface-canvas)]">
	<header class="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
		<div
			class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
		>
			<div class="flex items-center gap-6">
				<a href={resolve('/(marketplace)')} class="flex items-center gap-2.5 text-slate-900">
					<span
						class="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-brand-700)] text-white shadow-xs"
					>
						<Pill class="h-5 w-5" aria-hidden="true" />
					</span>
					<span class="text-lg font-bold tracking-tight">Dawaza</span>
				</a>

				<nav aria-label="Marketplace navigation" class="hidden items-center gap-5 md:flex">
					<a
						href={resolve('/(marketplace)')}
						class="text-sm font-medium text-slate-700 hover:text-[var(--color-brand-700)]"
					>
						Marketplace
					</a>
					<a
						href={resolve('/(marketplace)/pharmacy/[slug]', { slug: 'sharma-medical' })}
						class="text-sm font-medium text-slate-700 hover:text-[var(--color-brand-700)]"
					>
						Sharma Medical
					</a>
					<a
						href={resolve('/(marketplace)/pharmacy/[slug]', { slug: 'carewell-chemists' })}
						class="text-sm font-medium text-slate-700 hover:text-[var(--color-brand-700)]"
					>
						Carewell Chemists
					</a>
				</nav>
			</div>

			<div class="hidden max-w-sm flex-1 lg:block">
				<Input
					type="search"
					placeholder="Search medicines, wellness, pharmacies..."
					aria-label="Search marketplace"
					bind:value={searchQuery}
				>
					{#snippet leading()}
						<Search class="h-4 w-4" aria-hidden="true" />
					{/snippet}
				</Input>
			</div>

			<div class="hidden items-center gap-2.5 md:flex">
				<a
					href={resolve('/(portal)/portal')}
					class="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
				>
					<Store class="h-4 w-4 text-slate-500" aria-hidden="true" />
					Pharmacy Portal
				</a>
				<a
					href={resolve('/(admin)/admin')}
					class="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
				>
					Admin
				</a>
				<span
					class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500"
					title="Cart & checkout are scheduled for a later milestone"
				>
					<ShoppingBag class="h-4 w-4" aria-hidden="true" />
					Cart (0)
				</span>
			</div>

			<button
				type="button"
				aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
				aria-expanded={mobileMenuOpen}
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
				class="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
			>
				{#if mobileMenuOpen}
					<X class="h-5 w-5" />
				{:else}
					<Menu class="h-5 w-5" />
				{/if}
			</button>
		</div>

		{#if mobileMenuOpen}
			<div class="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
				<div class="mb-3">
					<Input
						type="search"
						placeholder="Search medicines or pharmacies..."
						aria-label="Search marketplace"
						bind:value={searchQuery}
					>
						{#snippet leading()}
							<Search class="h-4 w-4" aria-hidden="true" />
						{/snippet}
					</Input>
				</div>
				<nav class="flex flex-col gap-1">
					<a
						href={resolve('/(marketplace)')}
						onclick={() => (mobileMenuOpen = false)}
						class="rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
					>
						Marketplace
					</a>
					<a
						href={resolve('/(marketplace)/pharmacy/[slug]', { slug: 'sharma-medical' })}
						onclick={() => (mobileMenuOpen = false)}
						class="rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
					>
						Sharma Medical Storefront
					</a>
					<a
						href={resolve('/(marketplace)/pharmacy/[slug]', { slug: 'carewell-chemists' })}
						onclick={() => (mobileMenuOpen = false)}
						class="rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
					>
						Carewell Chemists Storefront
					</a>
					<hr class="my-2 border-slate-200" />
					<a
						href={resolve('/(portal)/portal')}
						onclick={() => (mobileMenuOpen = false)}
						class="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
					>
						Pharmacy Portal
					</a>
					<a
						href={resolve('/(admin)/admin')}
						onclick={() => (mobileMenuOpen = false)}
						class="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
					>
						Platform Admin
					</a>
				</nav>
			</div>
		{/if}
	</header>

	<main class="flex-1">
		{@render children()}
	</main>

	<footer class="border-t border-slate-200 bg-white">
		<div
			class="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8"
		>
			<div class="flex items-center gap-2">
				<ShieldCheck class="h-4 w-4 text-[var(--color-brand-700)]" aria-hidden="true" />
				<span>Dawaza connects customers exclusively with licensed, verified pharmacies.</span>
			</div>
			<div class="flex items-center gap-4">
				<Badge variant="neutral">Phase 1 Foundation</Badge>
				<a href={resolve('/(portal)/portal')} class="hover:text-slate-800">Partner with Dawaza</a>
			</div>
		</div>
	</footer>
</div>

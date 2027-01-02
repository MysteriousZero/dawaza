<script lang="ts">
import {
	ArrowLeft,
	Menu,
	Pill,
	Search,
	ShieldCheck,
	ShoppingBag,
	Store,
	User,
	X
} from 'lucide-svelte';
import type { Snippet } from 'svelte';
import { Badge, Input } from '#lib/components/ui';
import {
	getPharmacyMonogram,
	isSafeImageUrl,
	isSafeStorefrontHref,
	resolveStorefrontThemeStyle
} from '#lib/domains/storefront/theme';
import type { StorefrontIdentity } from '#lib/types/storefront';
import { resolve } from '$app/paths';
import { page } from '$app/state';

interface Props {
	children: Snippet;
}

let { children }: Props = $props();
let mobileMenuOpen = $state(false);
let searchQuery = $state('');
let logoLoadFailed = $state(false);

const isStorefrontRoute = $derived(
	Boolean(page.params.slug) || page.url.pathname.startsWith('/pharmacy/')
);

const storefrontIdentity = $derived(
	(page.data.storefrontIdentity as StorefrontIdentity | null | undefined) ??
		null
);

const headerThemeStyle = $derived(
	isStorefrontRoute && storefrontIdentity
		? resolveStorefrontThemeStyle({
				preset: storefrontIdentity.branding.preset,
				accentHex: storefrontIdentity.branding.accentHex ?? undefined
			})
		: ''
);

const validLogoUrl = $derived(
	storefrontIdentity &&
		!logoLoadFailed &&
		isSafeImageUrl(storefrontIdentity.logoUrl)
		? storefrontIdentity.logoUrl
		: null
);

const safeStorefrontNavLinks = $derived(
	(storefrontIdentity?.branding.navLinks ?? []).filter((link) =>
		isSafeStorefrontHref(link.href)
	)
);

$effect(() => {
	// Reset image error state whenever navigating to a different pharmacy logo
	void storefrontIdentity?.logoUrl;
	logoLoadFailed = false;
});
</script>

<div class="flex min-h-screen flex-col bg-[var(--color-surface-canvas)]">
	<header
		style={headerThemeStyle}
		class="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm"
	>
		<div
			class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
		>
			<div class="flex min-w-0 items-center gap-4 sm:gap-6">
				{#if isStorefrontRoute}
					{#if storefrontIdentity}
						<a
							href={resolve('/(marketplace)/pharmacy/[slug]', {
								slug: storefrontIdentity.slug
							})}
							class="flex min-w-0 items-center gap-2.5 text-slate-900"
						>
							{#if validLogoUrl}
								<img
									src={validLogoUrl}
									alt={`${storefrontIdentity.displayName} logo`}
									onerror={() => (logoLoadFailed = true)}
									class="h-9 w-9 shrink-0 rounded-xl border border-slate-200 object-cover"
								/>
							{:else}
								<span
									class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold shadow-xs"
									style="background-color: var(--storefront-accent, var(--color-brand-700)); color: var(--storefront-accent-foreground, #ffffff);"
								>
									{getPharmacyMonogram(storefrontIdentity.displayName)}
								</span>
							{/if}
							<span class="truncate text-base font-bold tracking-tight sm:text-lg">
								{storefrontIdentity.displayName}
							</span>
						</a>
					{:else}
						<div class="flex items-center gap-2.5 text-slate-900">
							<span
								class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-200 text-xs font-bold text-slate-700"
							>
								RX
							</span>
							<span class="text-base font-bold tracking-tight">Pharmacy Storefront</span>
						</div>
					{/if}

					<nav
						aria-label="Storefront navigation"
						class="hidden items-center gap-4 md:flex"
					>
						<a
							href={resolve('/(marketplace)')}
							class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
						>
							<ArrowLeft class="h-3.5 w-3.5" aria-hidden="true" />
							Dawaza Marketplace
						</a>
						{#each safeStorefrontNavLinks as navLink (navLink.href + navLink.label)}
							<a
								href={navLink.href}
								class="text-sm font-medium text-slate-700 hover:text-slate-900"
							>
								{navLink.label}
							</a>
						{/each}
					</nav>
				{:else}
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
							aria-current={page.url.pathname === '/' ? 'page' : undefined}
							class="text-sm font-medium text-slate-700 hover:text-[var(--color-brand-700)]"
						>
							Marketplace
						</a>
						<a
							href={resolve('/(portal)/portal')}
							class="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-[var(--color-brand-700)]"
						>
							<Store class="h-4 w-4 text-slate-500" aria-hidden="true" />
							Pharmacy Portal
						</a>
					</nav>
				{/if}
			</div>

			{#if !isStorefrontRoute}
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
			{/if}

			<div class="hidden items-center gap-2.5 md:flex">
				{#if !isStorefrontRoute}
					<a
						href={resolve('/(admin)/admin')}
						class="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
					>
						Admin
					</a>
				{/if}
				<a
					href={resolve('/(portal)/portal')}
					class="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
				>
					<User class="h-4 w-4 text-slate-500" aria-hidden="true" />
					Account
				</a>
				<span
					class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600"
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
				aria-controls="marketplace-mobile-nav"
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
			<div id="marketplace-mobile-nav" class="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
				{#if !isStorefrontRoute}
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
				{/if}
				<nav
					aria-label={isStorefrontRoute ? 'Storefront mobile navigation' : 'Marketplace mobile navigation'}
					class="flex flex-col gap-1"
				>
					{#if isStorefrontRoute}
						<a
							href={resolve('/(marketplace)')}
							onclick={() => (mobileMenuOpen = false)}
							class="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
						>
							<ArrowLeft class="h-4 w-4" aria-hidden="true" />
							Back to Dawaza Marketplace
						</a>
						{#each safeStorefrontNavLinks as navLink (navLink.href + navLink.label)}
							<a
								href={navLink.href}
								onclick={() => (mobileMenuOpen = false)}
								class="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
							>
								{navLink.label}
							</a>
						{/each}
					{:else}
						<a
							href={resolve('/(marketplace)')}
							onclick={() => (mobileMenuOpen = false)}
							class="rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
						>
							Marketplace
						</a>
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
					{/if}
					<hr class="my-2 border-slate-200" />
					<a
						href={resolve('/(portal)/portal')}
						onclick={() => (mobileMenuOpen = false)}
						class="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
					>
						<User class="h-4 w-4" aria-hidden="true" />
						Account
					</a>
					<span class="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-500">
						<ShoppingBag class="h-4 w-4" aria-hidden="true" />
						Cart (0)
					</span>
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

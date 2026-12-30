<script lang="ts">
import {
	ArrowLeft,
	LayoutDashboard,
	Menu,
	Package,
	Paintbrush,
	ShoppingCart,
	Store,
	X
} from 'lucide-svelte';
import type { Snippet } from 'svelte';
import { Badge } from '#lib/components/ui';
import { resolve } from '$app/paths';

interface Props {
	children: Snippet;
}

let { children }: Props = $props();
let sidebarOpen = $state(false);

const navItems = [
	{
		label: 'Overview',
		href: '/portal',
		active: true,
		icon: LayoutDashboard,
		status: 'Ready'
	},
	{
		label: 'Storefront Builder',
		href: '/portal',
		active: false,
		icon: Paintbrush,
		status: 'Phase 3'
	},
	{
		label: 'Products & Stock',
		href: '/portal',
		active: false,
		icon: Package,
		status: 'Phase 4+'
	},
	{
		label: 'Orders',
		href: '/portal',
		active: false,
		icon: ShoppingCart,
		status: 'Phase 4+'
	}
];
</script>

<div class="flex min-h-screen bg-slate-50">
	<!-- Desktop Sidebar -->
	<aside class="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
		<div class="flex h-16 items-center gap-2.5 border-b border-slate-200 px-5">
			<span
				class="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-brand-700)] text-white"
			>
				<Store class="h-4 w-4" aria-hidden="true" />
			</span>
			<div>
				<p class="text-sm font-bold text-slate-900">Dawaza Portal</p>
				<p class="text-[11px] text-slate-500">Pharmacy Workspace</p>
			</div>
		</div>

		<nav aria-label="Pharmacy portal navigation" class="flex-1 space-y-1 p-3">
			{#each navItems as item (item.label)}
				<a
					href={resolve('/(portal)/portal')}
					aria-current={item.active ? 'page' : undefined}
					class="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors {item.active
						? 'bg-teal-50 text-[var(--color-brand-800)]'
						: 'text-slate-600 hover:bg-slate-100'}"
				>
					<span class="flex items-center gap-2.5">
						<item.icon class="h-4 w-4" aria-hidden="true" />
						{item.label}
					</span>
					{#if item.status !== 'Ready'}
						<Badge variant="neutral">{item.status}</Badge>
					{/if}
				</a>
			{/each}
		</nav>

		<div class="border-t border-slate-200 p-4">
			<a
				href={resolve('/(marketplace)')}
				class="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-[var(--color-brand-700)]"
			>
				<ArrowLeft class="h-3.5 w-3.5" aria-hidden="true" />
				Back to Marketplace
			</a>
		</div>
	</aside>

	<!-- Main Content -->
	<div class="flex min-w-0 flex-1 flex-col">
		<header
			class="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6"
		>
			<div class="flex items-center gap-3">
				<button
					type="button"
					aria-expanded={sidebarOpen}
					aria-controls="portal-mobile-nav"
					aria-label={sidebarOpen ? 'Close portal menu' : 'Open portal menu'}
					onclick={() => (sidebarOpen = !sidebarOpen)}
					class="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
				>
					{#if sidebarOpen}
						<X class="h-5 w-5" />
					{:else}
						<Menu class="h-5 w-5" />
					{/if}
				</button>
				<Badge variant="brand">Pharmacy Owner Portal</Badge>
			</div>

			<div class="flex items-center gap-3 text-xs text-slate-500">
				<span>Auth Guard: Pending Phase 2</span>
			</div>
		</header>

		{#if sidebarOpen}
			<div id="portal-mobile-nav" class="border-b border-slate-200 bg-white p-3 lg:hidden">
				<nav aria-label="Pharmacy portal mobile navigation" class="space-y-1">
					{#each navItems as item (item.label)}
						<a
							href={resolve('/(portal)/portal')}
							onclick={() => (sidebarOpen = false)}
							class="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
						>
							<span>{item.label}</span>
							<Badge variant="neutral">{item.status}</Badge>
						</a>
					{/each}
					<a
						href={resolve('/(marketplace)')}
						class="mt-2 block rounded-lg px-3 py-2 text-xs font-medium text-[var(--color-brand-700)]"
					>
						← Back to Marketplace
					</a>
				</nav>
			</div>
		{/if}

		<main class="flex-1 p-4 sm:p-6 lg:p-8">
			{@render children()}
		</main>
	</div>
</div>

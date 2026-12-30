<script lang="ts">
import {
	ArrowLeft,
	Blocks,
	Building2,
	LayoutGrid,
	Menu,
	ShieldAlert,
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
		label: 'Platform Overview',
		href: '/admin',
		active: true,
		icon: LayoutGrid,
		status: 'Ready'
	},
	{
		label: 'Pharmacies',
		href: '/admin',
		active: false,
		icon: Building2,
		status: 'Phase 5'
	},
	{
		label: 'Component Catalogue',
		href: '/admin',
		active: false,
		icon: Blocks,
		status: 'Phase 3'
	},
	{
		label: 'Compliance & Audit',
		href: '/admin',
		active: false,
		icon: ShieldAlert,
		status: 'Phase 5'
	}
];
</script>

<div class="flex min-h-screen bg-slate-50">
	<!-- Distinct Admin Sidebar -->
	<aside class="hidden w-64 shrink-0 flex-col bg-slate-900 text-slate-100 lg:flex">
		<div class="flex h-16 items-center gap-2.5 border-b border-slate-800 px-5">
			<span class="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white">
				<ShieldAlert class="h-4 w-4" aria-hidden="true" />
			</span>
			<div>
				<p class="text-sm font-bold text-white">Dawaza Admin</p>
				<p class="text-[11px] text-slate-400">Platform Governance</p>
			</div>
		</div>

		<nav aria-label="Platform administration navigation" class="flex-1 space-y-1 p-3">
			{#each navItems as item (item.label)}
				<a
					href={resolve('/(admin)/admin')}
					aria-current={item.active ? 'page' : undefined}
					class="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors {item.active
						? 'bg-slate-800 text-white'
						: 'text-slate-300 hover:bg-slate-800/60 hover:text-white'}"
				>
					<span class="flex items-center gap-2.5">
						<item.icon class="h-4 w-4" aria-hidden="true" />
						{item.label}
					</span>
					{#if item.status !== 'Ready'}
						<span class="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
							{item.status}
						</span>
					{/if}
				</a>
			{/each}
		</nav>

		<div class="border-t border-slate-800 p-4">
			<a
				href={resolve('/(marketplace)')}
				class="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white"
			>
				<ArrowLeft class="h-3.5 w-3.5" aria-hidden="true" />
				Back to Marketplace
			</a>
		</div>
	</aside>

	<div class="flex min-w-0 flex-1 flex-col">
		<header
			class="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6"
		>
			<div class="flex items-center gap-3">
				<button
					type="button"
					aria-expanded={sidebarOpen}
					aria-controls="admin-mobile-nav"
					aria-label={sidebarOpen ? 'Close admin menu' : 'Open admin menu'}
					onclick={() => (sidebarOpen = !sidebarOpen)}
					class="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
				>
					{#if sidebarOpen}
						<X class="h-5 w-5" />
					{:else}
						<Menu class="h-5 w-5" />
					{/if}
				</button>
				<Badge variant="neutral">Platform Administration</Badge>
			</div>

			<span class="text-xs text-slate-500">Role Guard: PLATFORM_ADMIN (Phase 2)</span>
		</header>

		{#if sidebarOpen}
			<div id="admin-mobile-nav" class="border-b border-slate-200 bg-slate-900 p-3 text-slate-100 lg:hidden">
				<nav aria-label="Platform administration mobile navigation" class="space-y-1">
					{#each navItems as item (item.label)}
						<a
							href={resolve('/(admin)/admin')}
							onclick={() => (sidebarOpen = false)}
							class="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
						>
							<span>{item.label}</span>
							<span class="text-xs text-slate-400">{item.status}</span>
						</a>
					{/each}
					<a
						href={resolve('/(marketplace)')}
						class="mt-2 block rounded-lg px-3 py-2 text-xs font-medium text-teal-300"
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

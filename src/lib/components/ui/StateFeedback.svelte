<script lang="ts">
import { AlertCircle, CheckCircle2, Inbox, Loader2 } from 'lucide-svelte';
import type { Snippet } from 'svelte';

type Status = 'loading' | 'empty' | 'error' | 'success';

interface Props {
	status: Status;
	title: string;
	description?: string;
	action?: Snippet;
}

let { status, title, description, action }: Props = $props();

const styleMap: Record<Status, { wrapper: string; iconColor: string }> = {
	loading: {
		wrapper: 'border-slate-200 bg-white',
		iconColor: 'text-[var(--color-brand-700)]'
	},
	empty: {
		wrapper: 'border-slate-200 bg-slate-50/70',
		iconColor: 'text-slate-400'
	},
	error: {
		wrapper: 'border-rose-200 bg-rose-50/60',
		iconColor: 'text-rose-600'
	},
	success: {
		wrapper: 'border-emerald-200 bg-emerald-50/60',
		iconColor: 'text-emerald-600'
	}
};
</script>

<div
	role={status === 'error' ? 'alert' : 'status'}
	aria-live="polite"
	class="flex flex-col items-center justify-center rounded-2xl border px-6 py-10 text-center {styleMap[
		status
	].wrapper}"
>
	<div class="mb-3 {styleMap[status].iconColor}">
		{#if status === 'loading'}
			<Loader2 class="h-7 w-7 animate-spin" aria-hidden="true" />
		{:else if status === 'empty'}
			<Inbox class="h-7 w-7" aria-hidden="true" />
		{:else if status === 'error'}
			<AlertCircle class="h-7 w-7" aria-hidden="true" />
		{:else}
			<CheckCircle2 class="h-7 w-7" aria-hidden="true" />
		{/if}
	</div>

	<h3 class="text-sm font-semibold text-slate-900">{title}</h3>
	{#if description}
		<p class="mt-1 max-w-md text-sm text-slate-600">{description}</p>
	{/if}

	{#if action}
		<div class="mt-4">
			{@render action()}
		</div>
	{/if}
</div>

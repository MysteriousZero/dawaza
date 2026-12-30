<script lang="ts">
import type { Snippet } from 'svelte';
import type { HTMLInputAttributes } from 'svelte/elements';

interface Props extends Omit<HTMLInputAttributes, 'value'> {
	label?: string;
	error?: string;
	hint?: string;
	value?: string;
	leading?: Snippet;
}

let {
	label,
	error,
	hint,
	id,
	leading,
	class: className = '',
	value = $bindable(''),
	...rest
}: Props = $props();

const fallbackId = $props.id();
const inputId = $derived(id ?? fallbackId);
</script>

<div class="flex flex-col gap-1.5">
	{#if label}
		<label for={inputId} class="text-sm font-medium text-slate-700">
			{label}
		</label>
	{/if}

	<div class="relative flex items-center">
		{#if leading}
			<span class="pointer-events-none absolute left-3 text-slate-400">
				{@render leading()}
			</span>
		{/if}
		<input
			id={inputId}
			bind:value
			aria-invalid={error ? 'true' : undefined}
			class="h-10 w-full rounded-xl border bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none disabled:bg-slate-50 disabled:text-slate-500 {leading
				? 'pr-3.5 pl-10'
				: 'px-3.5'} {error
				? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
				: 'border-slate-300 focus:border-[var(--color-brand-600)] focus:ring-teal-100'} {className}"
			{...rest}
		/>
	</div>

	{#if error}
		<p class="text-xs text-rose-600" role="alert">{error}</p>
	{:else if hint}
		<p class="text-xs text-slate-500">{hint}</p>
	{/if}
</div>

<script lang="ts">
import type { Snippet } from 'svelte';

type Variant = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info';

interface Props {
	variant?: Variant;
	class?: string;
	children: Snippet;
}

let { variant = 'neutral', class: className = '', children }: Props = $props();

const variantClasses: Record<Variant, string> = {
	neutral: 'bg-slate-100 text-slate-700 border-slate-200',
	brand: 'bg-teal-50 text-teal-800 border-teal-200',
	success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
	warning: 'bg-amber-50 text-amber-800 border-amber-200',
	danger: 'bg-rose-50 text-rose-800 border-rose-200',
	info: 'bg-sky-50 text-sky-800 border-sky-200'
};
</script>

<span
	class="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium {variantClasses[
		variant
	]} {className}"
>
	{@render children()}
</span>

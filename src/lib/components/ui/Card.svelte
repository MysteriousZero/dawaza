<script lang="ts">
import type { Snippet } from 'svelte';

type Padding = 'none' | 'sm' | 'md' | 'lg';

interface Props {
	padding?: Padding;
	class?: string;
	children: Snippet;
}

let { padding = 'md', class: className = '', children }: Props = $props();

const paddingClasses: Record<Padding, string> = {
	none: '',
	sm: 'p-4',
	md: 'p-5',
	lg: 'p-6 sm:p-8'
};
</script>

<div
	class="rounded-2xl border border-slate-200 bg-white shadow-xs {paddingClasses[
		padding
	]} {className}"
>
	{@render children()}
</div>

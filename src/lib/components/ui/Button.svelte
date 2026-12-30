<script lang="ts">
import type { Snippet } from 'svelte';
import type { HTMLButtonAttributes } from 'svelte/elements';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface Props extends HTMLButtonAttributes {
	variant?: Variant;
	size?: Size;
	children: Snippet;
}

let {
	variant = 'primary',
	size = 'md',
	type = 'button',
	class: className = '',
	children,
	...rest
}: Props = $props();

const variantClasses: Record<Variant, string> = {
	primary:
		'bg-[var(--color-brand-700)] text-white hover:bg-[var(--color-brand-800)] shadow-xs focus-visible:ring-[var(--color-brand-600)]',
	secondary:
		'bg-slate-100 text-slate-900 hover:bg-slate-200 focus-visible:ring-slate-400',
	outline:
		'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus-visible:ring-[var(--color-brand-600)]',
	ghost: 'text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-400',
	danger: 'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-500'
};

const sizeClasses: Record<Size, string> = {
	sm: 'h-8 px-3 text-xs gap-1.5 rounded-lg',
	md: 'h-10 px-4 text-sm gap-2 rounded-lg',
	lg: 'h-11 px-5 text-base gap-2 rounded-xl'
};
</script>

<button
	{type}
	class="inline-flex items-center justify-center font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 {variantClasses[
		variant
	]} {sizeClasses[size]} {className}"
	{...rest}
>
	{@render children()}
</button>

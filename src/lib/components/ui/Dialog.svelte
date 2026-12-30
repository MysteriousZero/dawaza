<script lang="ts">
import { Dialog } from 'bits-ui';
import { X } from 'lucide-svelte';
import type { Snippet } from 'svelte';

interface Props {
	open?: boolean;
	title: string;
	description?: string;
	trigger?: Snippet;
	children: Snippet;
}

let {
	open = $bindable(false),
	title,
	description,
	trigger,
	children
}: Props = $props();
</script>

<Dialog.Root bind:open>
	{#if trigger}
		<Dialog.Trigger>
			{@render trigger()}
		</Dialog.Trigger>
	{/if}
	<Dialog.Portal>
		<Dialog.Overlay class="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs" />
		<Dialog.Content
			class="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl focus:outline-none"
		>
			<div class="flex items-start justify-between gap-4">
				<div>
					<Dialog.Title class="text-lg font-semibold text-slate-900">{title}</Dialog.Title>
					{#if description}
						<Dialog.Description class="mt-1 text-sm text-slate-600">
							{description}
						</Dialog.Description>
					{/if}
				</div>
				<Dialog.Close
					aria-label="Close dialog"
					class="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
				>
					<X class="h-4 w-4" />
				</Dialog.Close>
			</div>
			<div class="mt-4">
				{@render children()}
			</div>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>

<script lang="ts">
import { AlertTriangle, FileCheck2, ShieldAlert } from 'lucide-svelte';
import type { RegulatoryDisclosure } from '#lib/types/storefront';

interface Props {
	disclosures: RegulatoryDisclosure;
}

let { disclosures }: Props = $props();
</script>

<aside
	aria-label="Mandatory Regulatory Disclosures"
	class="border-t border-slate-200 bg-slate-100/80"
>
	<div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
		<h2 class="text-xs font-semibold tracking-wider text-slate-500 uppercase">
			Regulatory & Patient Safety Disclosures
		</h2>
		<div class="mt-3 grid gap-3 sm:grid-cols-3">
			<div class="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5">
				<FileCheck2 class="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
				<p class="text-xs leading-relaxed text-slate-700">{disclosures.licenseStatement}</p>
			</div>
			<div class="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5">
				<ShieldAlert class="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
				<p class="text-xs leading-relaxed text-slate-700">{disclosures.prescriptionNotice}</p>
			</div>
			<div class="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5">
				<AlertTriangle class="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
				<p class="text-xs leading-relaxed text-slate-700">{disclosures.emergencyDisclaimer}</p>
			</div>
		</div>
	</div>
</aside>

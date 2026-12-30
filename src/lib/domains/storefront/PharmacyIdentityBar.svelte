<script lang="ts">
import { Clock, MapPin, ShieldCheck, UserCheck } from 'lucide-svelte';
import { Badge } from '#lib/components/ui';
import type { PharmacyIdentity } from '#lib/types/storefront';

interface Props {
	pharmacy: PharmacyIdentity;
}

let { pharmacy }: Props = $props();
</script>

<section aria-label="Mandatory Pharmacy Identity" class="border-b border-slate-200 bg-white">
	<div class="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
		<div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
			<div>
				<div class="flex flex-wrap items-center gap-2.5">
					<h1 class="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
						{pharmacy.name}
					</h1>
					{#if pharmacy.isVerified}
						<Badge variant="success">
							<ShieldCheck class="h-3.5 w-3.5" aria-hidden="true" />
							Licensed Pharmacy
						</Badge>
					{/if}
				</div>
				<p class="mt-1 text-sm text-slate-600">{pharmacy.tagline}</p>
			</div>

			<dl class="grid grid-cols-1 gap-2 text-xs text-slate-600 sm:grid-cols-3 sm:gap-4">
				<div class="rounded-xl bg-slate-50 px-3 py-2">
					<dt class="font-medium text-slate-500">Drug License</dt>
					<dd class="mt-0.5 font-semibold text-slate-900">{pharmacy.licenseNumber}</dd>
				</div>
				<div class="rounded-xl bg-slate-50 px-3 py-2">
					<dt class="inline-flex items-center gap-1 font-medium text-slate-500">
						<UserCheck class="h-3.5 w-3.5" aria-hidden="true" />
						Supervising Pharmacist
					</dt>
					<dd class="mt-0.5 font-semibold text-slate-900">{pharmacy.supervisingPharmacist}</dd>
				</div>
				<div class="rounded-xl bg-slate-50 px-3 py-2">
					<dt class="inline-flex items-center gap-1 font-medium text-slate-500">
						<Clock class="h-3.5 w-3.5" aria-hidden="true" />
						Hours
					</dt>
					<dd class="mt-0.5 font-semibold text-slate-900">{pharmacy.operatingHours}</dd>
				</div>
			</dl>
		</div>

		<p class="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-500">
			<MapPin class="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
			<span>{pharmacy.address} · Authority: {pharmacy.licensingAuthority}</span>
		</p>
	</div>
</section>

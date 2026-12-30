<script lang="ts">
import type { StorefrontConfig } from '#lib/types/storefront';
import PharmacyIdentityBar from './PharmacyIdentityBar.svelte';
import RegulatoryDisclosureFooter from './RegulatoryDisclosureFooter.svelte';
import StorefrontRenderer from './StorefrontRenderer.svelte';
import { resolveStorefrontThemeStyle } from './theme';

interface Props {
	config: StorefrontConfig;
}

let { config }: Props = $props();

const themeStyle = $derived(resolveStorefrontThemeStyle(config.theme));
</script>

<div style={themeStyle}>
	<!-- Mandatory Pharmacy Identity (outside optional component system) -->
	<PharmacyIdentityBar pharmacy={config.pharmacy} />

	<!-- Customisable Storefront Sections -->
	<div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
		<StorefrontRenderer sections={config.sections} />
	</div>

	<!-- Mandatory Regulatory Disclosures (outside optional component system) -->
	<RegulatoryDisclosureFooter disclosures={config.disclosures} />
</div>

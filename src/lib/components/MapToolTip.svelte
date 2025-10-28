<script lang="ts">
	import { Tooltip } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { fly, fade } from 'svelte/transition';

	interface Props {
		children: Snippet;
		trigger: Snippet;
		delayDuration?: number;
		side?: 'top' | 'bottom' | 'left' | 'right';
		sideOffset?: number;
		align?: 'start' | 'center' | 'end';
	}

	let {
		children,
		trigger,
		delayDuration = 200,
		side = 'top',
		sideOffset = 8,
		align = 'center'
	}: Props = $props();
</script>

<Tooltip.Provider>
	<Tooltip.Root {delayDuration}>
		<Tooltip.Trigger class="inline-flex items-center justify-center focus-visible:outline-none">
			{@render trigger?.()}
		</Tooltip.Trigger>
		<Tooltip.Content {side} {sideOffset} {align} forceMount>
			{#snippet child({ wrapperProps, props, open })}
				{#if open}
					<div {...wrapperProps}>
						<div
							{...props}
							transition:fly={{ duration: 200, y: -5 }}
							class="z-50 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-lg dark:border-gray-800 dark:bg-gray-950"
						>
							{@render children?.()}
						</div>
					</div>
				{/if}
			{/snippet}
		</Tooltip.Content>
	</Tooltip.Root>
</Tooltip.Provider>

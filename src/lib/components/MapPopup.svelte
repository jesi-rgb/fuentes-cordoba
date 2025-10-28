<script lang="ts">
	interface Props {
		comName: string;
		desc?: string;
	}

	let { comName, desc }: Props = $props();
</script>

<div
	class="rounded-lg border border-teal-800 bg-teal-100 p-4 shadow-lg dark:border-gray-800 dark:bg-gray-950"
>
	<h3 class="mb-1 text-sm font-semibold text-gray-900 dark:text-gray-100">
		{comName}
	</h3>
	{#if desc}
		<p class="text-xs text-gray-600 dark:text-gray-400">
			{desc}
		</p>
	{/if}
</div>

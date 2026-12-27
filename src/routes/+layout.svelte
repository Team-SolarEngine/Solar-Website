<script>
	import "beercss";
	import "material-dynamic-colors"

	let { children } = $props();
</script>

<svelte:head>
    <!-- yet another fnf team -->
    <title>Solar Engine - YAFT</title>
    <link rel="icon" href="/favicon.ico"/>
</svelte:head>

{@render children()}

<style>

:global(html), :global(body), :global(main) {
	margin: 0 !important;
	padding: 0 !important;
}

:global(*) {
	box-sizing: content-box;
}

/* AVOID USING HEADING ELEMENTS PLEASE THEY'RE WAY TO OFF */
:global(.h1) {
	font-size: 2.5rem;
} :global(.h2) {
	font-size: 2rem;
} :global(.h3) {
	font-size: 1.75rem;
} :global(.h4) {
	font-size: 1.5rem;
} :global(.h5) {
	font-size: 1.25rem;
} :global(.h6) {
	font-size: 1rem;
}

:global(.linkRef) {
    text-decoration: underline;
    color: mediumpurple;
}

</style>
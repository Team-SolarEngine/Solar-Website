<script>
	import favicon from '#lib/assets/favicon.svg';
	import "beercss";
	import "material-dynamic-colors"

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}

<style>

html, body {
	margin: 0;
	padding: 0;
}

* {
	box-sizing: content-box;
}

/* AVOID USING HEADING ELEMENTS PLEASE THEY'RE WAY TO OFF */
.h1 {
	font-size: 2.5rem;
} .h2 {
	font-size: 2rem;
} .h3 {
	font-size: 1.5rem;
} .h4 {
	font-size: 1.5rem;
} .h5 {
	font-size: 1.25rem;
} .h6 {
	font-size: 1rem;
}

</style>
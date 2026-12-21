<script>
    import { onMount } from 'svelte';
	import Navbar from "../components/Navbar.svelte"
	import "beercss";
	import "material-dynamic-colors"

	let { children } = $props();
	let page = "";

	onMount(() => {
		page = window.location.pathname;
	})
</script>

<svelte:head>
</svelte:head>

<main>
	<Navbar curPage={page} />
	{@render children()}
</main>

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
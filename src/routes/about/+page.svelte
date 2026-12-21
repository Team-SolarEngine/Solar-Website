<script>
    import { onMount } from "svelte";
    import Navbar from "../../components/Navbar.svelte";
</script>

<main style="display: flex; gap: 1rem;">
    <Navbar curPage="/about" />

    <article style="height: auto; width: 60vw; margin: 1rem auto auto;">
        <span class="h1">About Team Solar Engine</span>
        <p>Hi, we're the Solar Engine Team, we're a small group of people who develop tools to make your Friday Night Funkin modding experience easier.</p>
        <p>In this website you can find the projects we work on, for example:</p>
        <ul class="list border">
            <li>Solar Engine</li>
            <li>Solar Lanucher</li>
            <li>Solar LanDroid</li>
        </ul>

        <img src="https://http.cat/302" style="width: 100%; margin-top: 100rem;" alt="cat"/>
    </article>
</main>

<style>
    main {
        flex-direction: row;
        @media screen and (max-width: 768px) {
            flex-direction: column;
        }
    }
</style>
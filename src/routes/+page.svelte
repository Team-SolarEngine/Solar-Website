<script>
    import Navbar from "../components/Navbar.svelte";
</script>

<main style="display: flex; flex-direction: row; gap: 1rem;">
    <Navbar curPage="/" />

    <section style="display: flex; flex-direction: column; justify-content: center; align-items: center; height: 100vh; width: 100vw; padding-right: 18px;">
        <span class="h1" style="text-decoration: underline; font-style: italic;">we make cool fnf shit</span>
        <span>check on the sidebar what we do :]</span>

        <article style="margin-bottom: 16px;">
            <div class="shape loading-indicator medium"></div>
        </article>

        <span>we like material design 3 expressive</span>
        <span>we made an fnf engine, desktop and mobile launchers</span>

        <hr class="medium" />

        <article style="display: flex; flex-direction: column; text-align: center;">
            <span>made with <i>favorite</i></span>
            <span>made by passionate people</span>
        </article>
    </section>
</main>
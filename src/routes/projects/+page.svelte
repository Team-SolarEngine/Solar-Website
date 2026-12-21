<script>
    import Navbar from "../../components/Navbar.svelte";

    // name, repo_name
    //   external api: stars, downloads, forks
    const projects = [
        { name: "Solar Engine", repo_name: "Solar-Engine-Archived" },
        { name: "Solar Launcher", repo_name: "solar-lanucher" },
        { name: "SolarLanDroid", repo_name: "solarlandroid" },
    ]
</script>

<main style="display: flex; flex-direction: row; gap: 1rem;">
    <Navbar curPage="/projects" />

    <article style="display:flex; flex-direction: column; overflow-y: scroll;">
        {#each projects as project}
            <article>
                <span class="h2">{project.name}</span>
            </article>
        {/each}
    </article>
</main>
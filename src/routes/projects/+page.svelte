<script>
    import Navbar from "../../components/Navbar.svelte";

    // name, description_link, repo_name
    //   external api: stars, downloads, forks
    const projects = [
        { name: "Solar Engine", description_link: "https://raw.githubusercontent.com/Team-SolarEngine/Solar-Engine-Archived/refs/heads/main/README.md", repo_name: "Solar-Engine-Archived" },
        { name: "Solar Launcher", description_link: "https://raw.githubusercontent.com/Team-SolarEngine/solar-lanucher/refs/heads/main/README.md", repo_name: "solar-lanucher" },
        { name: "SolarLanDroid", description_link: "https://raw.githubusercontent.com/Team-SolarEngine/solarlandroid/refs/heads/main/README.md", repo_name: "solarlandroid" },
    ]
</script>

<main style="display: flex; flex-direction: row; gap: 1rem;">
    <Navbar curPage="/projects" />

    <section style="display:flex; flex-direction: column;">
        {#each projects as project}
            <div>
                <h1>{project.name}</h1>
            </div>
        {/each}
    </section>
</main>
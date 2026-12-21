<script>
    import { onMount } from "svelte";
    import Navbar from "../../components/Navbar.svelte";
    import { marked } from 'marked';

    let curProject = $state("Solar-Engine-Archive");
    let projREADME = $state("")
    let projStats = $state([])
    let loading = $state(true);

    // name, repo_name
    // external api: stars, downloads, forks
    const projects = [
        { name: "Engine", repo_name: "Solar-Engine-Archive" },
        { name: "Launcher", repo_name: "solar-lanucher" },
        { name: "LanDroid", repo_name: "solarlandroid" },
    ]

    async function getProject() {
        loading = true;
        const res = await fetch(`/api/github?repo=${curProject}`)
            .catch((e) => { console.error(e) })
        const dat = await res.json()
            .catch((e) => { console.error(e) })

        projREADME = dat["readme"]
        projStats = dat["stats"]
        loading = false
    }

    async function changeProject(repo_name) {
        curProject = repo_name
        getProject()
    }

    onMount(() => {
        getProject()
    })
</script>

<main style="display: flex;">
    <Navbar curPage="/projects" />

    <div style="display: flex; flex-direction: column; padding: 8px; width: 100%;">
        <article style="display: flex; flex-direction: row; overflow-y: scroll; gap: 1rem;">
            {#each projects as project}
                <article onclick={() => changeProject(project.repo_name)} class="cursor" style="margin-block-start: 0;">
                    <span class="h2">{project.name}</span>
                </article>
            {/each}
        </article>

        <article style="flex: 1;">
            {#if !loading}
                <div style="display: flex; flex-direction: row; gap: 1rem;">
                    <article style="flex: 1; text-align: center; margin-block-start: 0;">
                        <i>star</i>
                        <span>{projStats["star"]} Stars</span>
                    </article>
                    <article style="flex: 1; text-align: center; margin-block-start: 0;">
                        <svg data-component="Octicon" aria-hidden="true" focusable="false" class="octicon octicon-repo-forked" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z"></path></svg>
                        <span>{projStats["fork"]} Forks</span>
                    </article>
                    <article style="flex: 1; text-align: center; margin-block-start: 0;">
                        <i>language</i>
                        <span>{projStats["lang"]}</span>
                    </article>
                </div>

                <div style="padding: 2rem;" class="readme">
                    {@html marked.parse(projREADME)}
                </div>
            {:else}
                <div style="display: flex; flex-direction: column; justify-content: center; align-items: center; opacity: 0.5; height: 100vh;">
                    <!-- <span class="h2">Loading...</span>
                    <div class="shape loading-indicator small"></div> -->
                    <img src="https://http.cat/102" alt="loading..." />
                </div>
            {/if}
        </article>
    </div>
</main>

<style>
    .cursor:hover {
        cursor: pointer;
    }

    .readme {
        :global(img) {
            display: none;
        }

        :global(a) {
            text-decoration: underline;
            color: mediumpurple;
        }
    }

    main {
        flex-direction: row;
        @media screen and (max-width: 768px) {
            flex-direction: column;
        }
    }
</style>
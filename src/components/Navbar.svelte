<script>
    import { onMount } from "svelte";

    let {
        curPage = "/"
    } = $props()

    const pages = [
        { name: "Home", icon: "home", route: "/" },
        { name: "Projects", icon: "folder", route: "/projects" },
        { name: "About", icon: "info", route: "/about" },
    ]

    let widthPage = $state()
    onMount(() => {
        widthPage = window.innerWidth;
    })
</script>

{#if widthPage >= 768}
    <nav class="max left" style="background-color: var(--surface-container); min-width: 20rem;">
        <div style="text-align: left; margin-bottom: 16px;">
            <span class="h1">Solar FNF Team</span>
            <span>Yet another team. Or is it?</span>
        </div>
    
        <div style="display: flex; flex-direction: column; gap:0.4rem;">
            {#each pages as page}
                <a href="{page.route}" class={{active: curPage == page.route}} style="justify-content: left; width: 12rem;">
                    <i>{page.icon}</i>
                    <span>{page.name}</span>
                </a>
            {/each}
        </div>
    
        <div class="max"></div>
    
        <div style="opacity: 0.5; display: flex; flex-direction: column; text-align: left; margin-bottom: 16px;">
            <span>Solar FNF Team</span>
            <span>Not affiliated with Funkin' Crew</span>
        </div>
    </nav>
{:else}
    <nav class="top">
        {#each pages as page}
            <a href="{page.route}" class={{active: curPage == page.route}} style="justify-content: left;">
                <i>{page.icon}</i>
                <span>{page.name}</span>
            </a>
        {/each}
    </nav>
{/if}

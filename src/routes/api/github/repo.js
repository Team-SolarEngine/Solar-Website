import { GITHUB_API_KEY } from '$app/env/private';
const GITHUB_API_URL = "https://api.github.com/repos/Team-SolarEngine"
import { error } from "@sveltejs/kit";

async function main(repo) {
    const _readme = await getReadme(repo)
    const _stats = await getStats(repo)

    return new Response(JSON.stringify({
        readme: _readme,
        stats: _stats,
    }))
}

async function getReadme(repo) {
    const URL_GET = `https://raw.githubusercontent.com/Team-SolarEngine/${repo}/refs/heads/main/README.md`;

    const res = await fetch(URL_GET, { headers: buildHeader() })
        .catch((e) => { throw error(400, "Could not fetch repository.") })

    const dat = await res.text()
        .catch((e) => { throw error(400, "Could not get response JSON.") })

    return dat
}

async function getStats(repo) {
    const res = await fetch(`${GITHUB_API_URL}/${repo}`, { headers: buildHeader() })
        .catch((e) => { throw error(400, "Could not fetch repository.") })

    const dat = await res.json()
        .catch((e) => { throw error(400, "Could not get response JSON.") })

    return {
        star: dat.stargazers_count,
        lang: dat.language,
        fork: dat.forks_count
    }
}

function buildHeader() {
    return {
        "Authorization": `Bearer ${GITHUB_API_KEY}`,
        "Accept": "application/vnd.github+json",
        "User-Agent": "Team-SolarEngine"
    }
}

export default main;
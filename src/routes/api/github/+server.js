import { error } from "@sveltejs/kit";
import repoAPI from "./repo.js";

export async function GET({ url }) {
    const repo = url.searchParams.get("repo");

    if (repo !== "") {
        return await repoAPI(repo);
    }
    
    throw error(400, 'No repo was passed.');
}
export async function fetchRepos(username) {

    const response = await fetch(
        `https://api.github.com/users/${username}/repos`
    );

    const repos = await response.json();

    return repos;
}

export async function fetchRecentCommits(owner, repo) {

    try{

        const response = await fetch(
            `https://api.github.com/repos/${owner}/${repo}/commits?per_page=5`
        );

        const commits = await response.json();

        return commits.length;

    } catch(error){

        return 0;

    }

}
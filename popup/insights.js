const params = new URLSearchParams(window.location.search);

const repoUrl = params.get("repo") || params.get("activity");

const container = document.getElementById("insightContainer");

async function loadInsights(){

    try{

        const apiUrl = repoUrl.replace(
            "https://github.com",
            "https://api.github.com/repos"
        );

        const response = await fetch(apiUrl);

        const repo = await response.json();

        const commitsRes = await fetch(apiUrl + "/commits?per_page=5");

        const commits = await commitsRes.json();

        const commitCount = Array.isArray(commits) ? commits.length : 0;

        const productivityScore =
            (repo.stargazers_count * 2) +
            (repo.forks_count * 3) +
            (repo.watchers_count) +
            (commitCount * 5);

        container.innerHTML = `
        <div class="repo-card">

        <h2>${repo.name}</h2>

        ⭐ Stars: ${repo.stargazers_count}<br>
        🍴 Forks: ${repo.forks_count}<br>
        👀 Watchers: ${repo.watchers_count}<br>
        🐞 Open Issues: ${repo.open_issues_count}<br>
        🧠 Language: ${repo.language}<br>

        🔄 Recent Commits: ${commitCount}<br>

        <hr>

        <h3>🚀 Productivity Score</h3>

        ${productivityScore}

        </div>
        `;

    }
    catch(error){

        container.innerHTML="Error loading repository insights.";

    }

}

loadInsights();
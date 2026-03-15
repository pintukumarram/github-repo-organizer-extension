const params = new URLSearchParams(window.location.search);

const repoUrl = params.get("activity");

if(repoUrl){

loadActivity();

}

async function loadActivity(){

    const apiUrl = repoUrl.replace("https://github.com", "https://api.github.com/repos");

    const response = await fetch(apiUrl);

    const repo = await response.json();

    const chart = document.getElementById("activityChart");

    const score = repo.stargazers_count + repo.forks_count + repo.watchers_count;

    chart.innerHTML = `
    
    <h3>Repository Activity Score</h3>

    Stars
    <div class="bar" style="width:${repo.stargazers_count * 5}px"></div>

    Forks
    <div class="bar" style="width:${repo.forks_count * 10}px"></div>

    Watchers
    <div class="bar" style="width:${repo.watchers_count * 5}px"></div>

    <p><b>Total Activity Score:</b> ${score}</p>

    `;

}
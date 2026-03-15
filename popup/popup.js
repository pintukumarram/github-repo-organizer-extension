import { fetchRepos } from "../services/githubApi.js";
import { sortByRecentActivity } from "../utils/repoSorter.js";

let allRepos = [];
let selectedRepos = [];
let pinnedRepos = [];

const repoList = document.getElementById("repoList");

loadPinnedRepos();

document.getElementById("loadRepos").addEventListener("click", async () => {

    const username = document.getElementById("username").value;

    if (!username) {
        alert("Please enter GitHub username");
        return;
    }

    repoList.innerHTML = "Loading repositories...";

    const repos = await fetchRepos(username);

    allRepos = sortByRecentActivity(repos);

    renderRepos(allRepos);

});

document.getElementById("searchRepo").addEventListener("input", filterRepos);
document.getElementById("languageFilter").addEventListener("change", filterRepos);
document.getElementById("starFilter").addEventListener("change", filterRepos);

function filterRepos() {

    const searchText = document.getElementById("searchRepo").value.toLowerCase();
    const language = document.getElementById("languageFilter").value;
    const starLimit = parseInt(document.getElementById("starFilter").value);

    let filtered = allRepos.filter(repo => {

        const matchesSearch = repo.name.toLowerCase().includes(searchText);
        const matchesLanguage = language === "" || repo.language === language;
        const matchesStars = repo.stargazers_count >= starLimit;

        return matchesSearch && matchesLanguage && matchesStars;

    });

    renderRepos(filtered);

}

function renderRepos(repos) {

    repoList.innerHTML = "";

    repos.sort((a, b) => {
        return pinnedRepos.includes(b.id) - pinnedRepos.includes(a.id);
    });

    repos.forEach(repo => {

        const repoItem = document.createElement("div");

        repoItem.className = "repo-card";

        const isPinned = pinnedRepos.includes(repo.id);

        repoItem.innerHTML = `
            <b>${repo.name}</b> ${isPinned ? "⭐ Pinned" : ""}<br>
            ⭐ Stars: ${repo.stargazers_count}<br>
            🍴 Forks: ${repo.forks_count}<br>
            🧠 Language: ${repo.language || "N/A"}<br>

            <button class="pinBtn">${isPinned ? "Unpin" : "Pin"}</button>
            <button class="compareBtn">Compare</button>
            <button class="insightBtn">Insights</button>
            <button class="activityBtn">Activity</button>

            <hr>
        `;

        const compareBtn = repoItem.querySelector(".compareBtn");

        compareBtn.addEventListener("click", () => {

            selectedRepos.push(repo.html_url);

            if (selectedRepos.length === 2) {

                const url = `compare.html?repo1=${selectedRepos[0]}&repo2=${selectedRepos[1]}`;

                chrome.tabs.create({
                    url: chrome.runtime.getURL(`popup/${url}`)
                });

                selectedRepos = [];

            }

        });

        repoItem.querySelector(".pinBtn").addEventListener("click", () => {
            togglePin(repo.id);
        });

        repoItem.querySelector(".insightBtn").addEventListener("click", () => {

            chrome.tabs.create({
                url: chrome.runtime.getURL(`popup/insights.html?repo=${repo.html_url}`)
            });

        });

        repoItem.querySelector(".activityBtn").addEventListener("click", () => {

            chrome.tabs.create({
                url: chrome.runtime.getURL(`popup/insights.html?activity=${repo.html_url}`)
            });

        });

        repoList.appendChild(repoItem);

    });

}

function togglePin(repoId) {

    if (pinnedRepos.includes(repoId)) {
        pinnedRepos = pinnedRepos.filter(id => id !== repoId);
    } else {
        pinnedRepos.push(repoId);
    }

    chrome.storage.local.set({ pinnedRepos });

    renderRepos(allRepos);

}

function loadPinnedRepos() {

    chrome.storage.local.get(["pinnedRepos"], (result) => {

        pinnedRepos = result.pinnedRepos || [];

    });

}
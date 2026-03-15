console.log("GitHub Repo Organizer content script active");

function injectBanner() {
  const banner = document.createElement("div");

  banner.innerText = "GitHub Repo Organizer Active";

  banner.style.position = "fixed";
  banner.style.bottom = "20px";
  banner.style.right = "20px";
  banner.style.background = "#24292e";
  banner.style.color = "white";
  banner.style.padding = "10px";
  banner.style.borderRadius = "6px";
  banner.style.fontSize = "12px";
  banner.style.zIndex = "9999";

  document.body.appendChild(banner);
}

async function injectDashboard() {
  if (!location.href.includes("github.com")) {
    return;
  }

  const dashboard = document.createElement("div");

  dashboard.id = "repo-dashboard";

dashboard.innerHTML = `

<div style="display:flex;justify-content:space-between;align-items:center;">

<h3>🚀 Repo Organizer</h3>

<button id="closeDashboard">✖</button>

</div>

<div id="repo-stats">

Loading repository insights...

</div>

`;

  document.body.prepend(dashboard);

  try {
    const username = document
      .querySelector("meta[name='user-login']")
      ?.getAttribute("content");

    if (!username) {
      return;
    }

    const res = await fetch(`https://api.github.com/users/${username}/repos`);

    const repos = await res.json();

    let mostStarred = repos.sort(
      (a, b) => b.stargazers_count - a.stargazers_count,
    )[0];

    let mostActive = repos.sort(
      (a, b) => new Date(b.updated_at) - new Date(a.updated_at),
    )[0];

    document.getElementById("repo-stats").innerHTML = `

⭐ Most Starred Repo
<br>
<a href="${mostStarred.html_url}" target="_blank">
${mostStarred.name}
</a>

<hr>

🔥 Most Active Repo
<br>
<a href="${mostActive.html_url}" target="_blank">
${mostActive.name}
</a>

`;
  } catch (err) {
    document.getElementById("repo-stats").innerHTML =
      "Unable to load repo stats";
  }
}

document.addEventListener("click",(e)=>{

if(e.target.id==="closeDashboard"){

document.getElementById("repo-dashboard").remove();

}

});


injectDashboard();
injectBanner();

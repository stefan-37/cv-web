class Repo{
    name;
    description;
    language;
    stargazers_count;
    svn_url;

    constructor(name, description, language, stargazers_count, url) {
        this.name = name;
        this.description = description;
        this.language = language;
        this.stargazers_count = stargazers_count;
        this.svn_url = url;
    }
}

function Card(repo){
    return `
    <div class="card">
        <div class = "card-name"><h2 >${repo.name}</h2></div>
        <p>${repo.description}</p>
        <div class="card-info">
            <p>Language: ${repo.language}</p>
            <p>Stars: ${repo.stargazers_count}</p>
            <a  href="${repo.svn_url}" target="_blank">Github</a>
        </div>
    </div>
    `;
}

let repoCache = [];
let visibleCount = 0;
let currentKeyword = "";
const BATCH = 6;

async function renderRepos(event){
    event.preventDefault();
    document.getElementById("content").innerHTML = `<div class="loader"></div>`;

    try{
        const data = await fetch("/api/server").then(repo => repo.json());
        repoCache = data.filter(s => s.fork === false);

        if(repoCache.length < 5){
            const repos = await fetch("./components/repos.json").then(repo => repo.json());
            repoCache = repoCache.concat(repos);
        }
    }
    catch (error) {
        document.getElementById("content").innerHTML = `<p>Error fetching repositories</p>`;
        return;
    }

    document.getElementById("content").innerHTML = `
        <input id="repo-search" type="search" placeholder="Search projects..." autocomplete="off">
        <div id="repo-container"></div>
        <div id="pager"></div>
    `;

    const search = document.getElementById("repo-search");
    search.addEventListener("input", () => { visibleCount = BATCH; displayRepos(search.value); });

    document.getElementById("pager").addEventListener("click", e => {
        if (e.target.id !== "load-more") return;
        visibleCount += BATCH;
        displayRepos();
    });

    visibleCount = BATCH;
    displayRepos("");
}

function displayRepos(keyword = currentKeyword){
    currentKeyword = keyword;
    const term = keyword.trim().toLowerCase();
    const matches = repoCache.filter(repo =>
        (repo.name || "").toLowerCase().includes(term)
    );

    visibleCount = Math.min(Math.max(visibleCount, BATCH), matches.length);

    document.getElementById("repo-container").innerHTML = matches.length
        ? matches.slice(0, visibleCount).map(Card).join("")
        : `<p>No projects match "${keyword}".</p>`;

    const pager = document.getElementById("pager");
    pager.innerHTML = visibleCount < matches.length
        ? `<button id="load-more">Load more</button>`
        : "";
}


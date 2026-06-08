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
            <a href="${repo.svn_url}" target="_blank">Github</a>
        </div>
    </div>
    `;
}

let repoCache = [];
let visibleCount = 0;
const BATCH = 6;   // how many to reveal per click (3 rows × 3 cols)

async function renderRepos(event){
    if (event) event.preventDefault();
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
    visibleCount = BATCH;
    displayRepos("");
}

function displayRepos(keyword){
    const term = keyword.trim().toLowerCase();
    const matches = repoCache.filter(repo =>
        (repo.name || "").toLowerCase().includes(term)
    );

    // clamp so a narrowed search can't leave visibleCount too high
    visibleCount = Math.min(Math.max(visibleCount, BATCH), matches.length);

    const shown = matches.slice(0, visibleCount);

    document.getElementById("repo-container").innerHTML = shown.length
        ? shown.map(Card).join("")
        : `<p>No projects match "${keyword}".</p>`;

    renderLoadMore(matches.length, keyword);
}

function renderLoadMore(total, keyword){
    const pager = document.getElementById("pager");
    if (visibleCount >= total) { pager.innerHTML = ""; return; }

    pager.innerHTML = `<button id="load-more">Load more (${total - visibleCount} left)</button>`;
    document.getElementById("load-more").addEventListener("click", () => {
        visibleCount += BATCH;
        displayRepos(keyword);
    });
}


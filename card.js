class Repo{
    name;
    description;
    language;
    stargazers_count;
    url;

    constructor(name, description, language, stargazers_count, url) {
        this.name = name;
        this.description = description;
        this.language = language;
        this.stargazers_count = stargazers_count;
        this.url = url;
    }
}

function Card(repo){
    const card = `
    <div class="card">
        <div class = "card-name"><h2 >${repo.name}</h2></div>
        <p>${repo.description}</p>
        <div class="card-info">
            <p>Language: ${repo.language}</p>
            <p>Stars: ${repo.stargazers_count}</p>
            <a href="${repo.url}" target="_blank">View Repository</a>
        </div>
    </div>
    `
    return card;
}

async function renderRepos(event){
    event.preventDefault();
    let cards;
    let count = 0;
    try{
        const data = await fetch("https://api.github.com/users/stefan-37/repos")
        .then(repo=> repo.json())
        count = data.length;
        cards = data.map(Card).join("");
    }
    catch (error) {
        cards = "";
    }
    if(count < 5){
        const repos = await fetch("repos.json")
        .then(repo => repo.json())
        const extra = repos.map(Card);

        for(let i = 0; i < 5 - count; i++){
            cards += extra[i];
        }
    }
    document.getElementById("content").innerHTML = `<div id="repo-container">${cards}</div>`;
}


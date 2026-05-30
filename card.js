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

async function renderRepos(event){
    event.preventDefault();
    document.getElementById("content").innerHTML = `<div class="loader"></div>`;
    let cards;
    let count = 0;
    try{
        const data = await fetch("https://api.github.com/users/stefan-37/repos")
        .then(repo=> repo.json())
        count = data.length;
        cards = data
            .filter(s=>{return s[`fork`]===false})
            .map(Card)
            .join("");
    }
    catch (error) {
        cards = `<p>Error fetching repositories: ${error.message}</p>`;
    }
    finally{
    if(count < 5){
        const repos = await fetch("repos.json")
        .then(repo => repo.json())
        let repo = repos.map(Card).join("");
        cards += repo;
        }   
    }
    document.getElementById("content").innerHTML = `<div id="repo-container">${cards}</div>`;
}


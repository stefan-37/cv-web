var nav = document.getElementById("nav");

var buttons = `
    <ul>
        <li><a id="home-button" href="">Home</a></li>
        <li><a id="about-button" href="">About</a></li>
        <li><a id="repo-button" href="">Projects</a></li>
        <li><a id="contact-button" href="">Contact</a></li>
    </ul>
`;

nav.innerHTML = buttons;

document.getElementById("repo-button").addEventListener("click", renderRepos);

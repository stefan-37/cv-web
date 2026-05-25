var nav = document.getElementById("nav");

var buttons = `
    <ul>
        <li><a id="home-button" href="">Home</a></li>
        <li><a id="about-button" href="">About</a></li>
        <li><a id="repo-button" href="">Projects</a></li>
    </ul>
`;

nav.innerHTML = buttons;

document.getElementById("repo-button").addEventListener("click", renderRepos);
document.getElementById("about-button").addEventListener("click",renderAbout);
document.getElementById("home-button").addEventListener("click",renderHome);

const clickable = document.querySelectorAll("a");

clickable.forEach(button => {
    button.addEventListener('click', function() {
        clickable.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    });
});

document.getElementById("home-button").click();
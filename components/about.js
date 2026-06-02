function renderAbout(event){
    event.preventDefault();
    let data = `
        <h1>About Me</h1>

        <h2>Education</h2>
        <h3>University Lucian Blaga Sibiu</h3>
        <p>Computer Engineering &middot; 2024&ndash;2028</p>

        <h3>Onisifor Ghibu High School</h3>
        <p>Computer Science &middot; 2020&ndash;2024</p>

        <h2>Languages</h2>
        <ul>
            <li>Go</li>
            <li>Python</li>
            <li>C++</li>
            <li>Java</li>
        </ul>

        <h2>Interests</h2>
        <ul>
            <li>Backend</li>
            <li>DevOps</li>
            <li>ML / AI</li>
        </ul>
    `;
    document.getElementById("content").innerHTML = `<div id="about-container">${data}</div>`;
}

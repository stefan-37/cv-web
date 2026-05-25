function renderAbout(event){
    event.preventDefault();
    let data = `
        <h1>About Me</h1>
        <p>cevadbbidsif</p>
    `
    document.getElementById("content").innerHTML = `<div id="about-container">${data}</div>`;
}
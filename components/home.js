function renderHome(event) {
    event.preventDefault();
    document.getElementById("content").innerHTML = `
    <div id="home-container">
        <h1>Solomon Stefan</h1>
        <h5>Student</h5>
        <p>
            I'm a Computer Engineering student at Lucian Blaga University of Sibiu,
            focused on backend services, infrastructure, and the tooling that keeps
            them running. I work mainly in Go and Python, with C++ and Java in the
            mix too, and I'm steadily digging
            into DevOps and machine learning along the way.
        </p>
    </div>
`;
}
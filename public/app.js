async function loadInfo(){

    const response =
    await fetch("/api/info");

    const data =
    await response.json();

    document.getElementById("output")
    .innerHTML = `

        <h3>Application Information</h3>

        <br>

        <b>Name:</b> ${data.application}<br>
        <b>Version:</b> ${data.version}<br>
        <b>Environment:</b> ${data.environment}<br>
        <b>Status:</b> ${data.status}<br>
        <b>Timestamp:</b> ${data.timestamp}

    `;
}

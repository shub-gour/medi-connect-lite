async function run() {
    const symptoms = document.getElementById("symptoms").value.split(",");

    const res = await fetch("http://localhost:5000/run-agents", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            symptoms,
            userData: {
                depression: 60,
                anxiety: 70
            }
        })
    });

    const data = await res.json();

    document.getElementById("output").innerText = JSON.stringify(data, null, 2);
}
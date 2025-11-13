// Sends traveler info as JSON to the server and displays the response

document.getElementById("sendBtn").addEventListener("click", async () => {
  const traveler = {
    name: "Jaime",
    countries: ["USA", "Mexico", "Japan", "Canada", "France"]
  };

  try {
    const res = await fetch("/api/countries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(traveler)
    });

    const data = await res.json();
    document.getElementById("responseMsg").textContent = data.message;
  } catch (err) {
    document.getElementById("responseMsg").textContent = "Error contacting server.";
    console.error(err);
  }
});
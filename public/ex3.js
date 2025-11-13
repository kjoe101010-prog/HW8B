// Sends a new article title to the server and displays the response

document.getElementById("articleForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;

  try {
    const res = await fetch("/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title })
    });

    const data = await res.json();
    document.getElementById("message").textContent = data.message;
    e.target.reset(); // Clear input after submission
  } catch (err) {
    document.getElementById("message").textContent = "Error contacting server.";
    console.error(err);
  }
});
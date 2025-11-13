const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();


// ===== Middleware =====
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Serve static folders for CSS and JS
app.use(express.static(path.join(__dirname, "css")));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// GET request – display the form
app.get("/form", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "ex1.html"));
});

// POST request – process form and send confirmation
app.post("/form", (req, res) => {
  const { name, email } = req.body;
  res.send(`${name}, thank you for your order. We will keep you posted on delivery status at ${email}.`);
});


// GET request – display ex2 page
app.get("/ex2", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "ex2.html"));
});

// POST request – process traveler JSON data
app.post("/api/countries", (req, res) => {
  const { name, countries } = req.body;
  const count = countries.length;
  res.json({ message: `${name} visited ${count} countries.` });
});

// In-memory list of articles
let articles = [
  { id: 1, title: "First Article" },
  { id: 2, title: "Second Article" },
];

// GET request – display ex3 page
app.get("/ex3", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "ex3.html"));
});

// POST request – add new article and return confirmation
app.post("/articles", (req, res) => {
  const { title } = req.body;
  const newId = Math.max(...articles.map((a) => a.id)) + 1;
  articles.push({ id: newId, title });
  res.json({ message: `Added '${title}' with ID ${newId}` });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
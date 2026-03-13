const express = require("express");
const path = require("path");
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

let storedName = "";

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/submit", (req, res) => {
  storedName = req.body.name || "Stranger";
  console.log(`Stored name: ${storedName}`);
  res.redirect("/greeting");
});

app.get("/greeting", (req, res) => {
  if (!storedName) {
    return res.redirect("/");
  }
  res.sendFile(path.join(__dirname, "public", "greeting.html"));
});

app.get("/api/name", (req, res) => {
  res.json({ name: storedName });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

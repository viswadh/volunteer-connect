const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = 3000;

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// serve static files
app.use(express.static(path.join(__dirname, "frontend")));

// routes
const userRoutes = require("./backend/routes/userRoutes");
app.use("/users", userRoutes);

// mongodb
mongoose.connect(process.env.DB_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// home
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend/pages/index.html"));
});

// dynamic pages
app.get("/:page", (req, res) => {
  const filePath = path.join(
    __dirname,
    "frontend/pages",
    `${req.params.page}`
  );

  res.sendFile(filePath, (err) => {
    if (err) {
      res.status(404).send("Page not found");
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
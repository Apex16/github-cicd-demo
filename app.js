const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.status(200).json({
    message: "GitHub Actions CI/CD Demo",
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
  });
});

module.exports = app;


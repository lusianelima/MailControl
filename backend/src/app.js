const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("API MailControl funcionando!");
});

module.exports = app;
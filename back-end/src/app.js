const express = require("express");
const cors = require("cors");

const messageRoutes = require("./routes/messageRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Chat API is running 🚀");
});

app.use("/api/messages", messageRoutes);

module.exports = app;
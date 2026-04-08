const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/roleDB");

app.use("/admin", require("./routes/adminRoutes"));

app.listen(3000, () => console.log("Server running"));
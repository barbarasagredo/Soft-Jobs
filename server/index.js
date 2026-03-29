const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken")

const app = express();

app.listen(3000, console.log("Servidor encendido en puerto 3000"));
app.use(cors());
app.use(express.json());


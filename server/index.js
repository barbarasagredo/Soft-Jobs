const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const { AuthMiddleware } = require("./middlewares/auth");
const { validarCredenciales } = require("./middlewares/credenciales");
const { loggerMiddleware } = require("./middlewares/logger");
require("dotenv").config();

const app = express();

const SECRET = process.env.JWT_SECRET;

const {
  verificarCredenciales,
  registrarUsuario,
  obtenerUsuario,
} = require("./consultas");

app.listen(3000, console.log("Servidor encendido en puerto 3000"));
app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

app.get("/usuarios", AuthMiddleware, async (req, res) => {
  try {
    const { email } = req.usuario;
    const usuario = await obtenerUsuario(email);
    res.json(usuario);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const usuario = await verificarCredenciales(email, password);
    const token = jwt.sign(
      {
        id: usuario.id,
        email: usuario.email,
        rol: usuario.rol,
        lenguage: usuario.lenguage,
      },
      SECRET,
      { expiresIn: 180 },
    );
    res.send({ message: "Sesión iniciada con éxito", token: token });
  } catch (error) {
    console.log("Error al loguearse", error);
    res.status(401).send(error);
  }
});

app.post("/usuarios", validarCredenciales, async (req, res) => {
  try {
    const { email, password, rol, lenguage } = req.body;
    let usuario = await registrarUsuario(email, password, rol, lenguage);
    res.status(201).json({
      message: "Usuario creado con éxito",
      usuario: usuario,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      code: error.code,
    });
  }
});

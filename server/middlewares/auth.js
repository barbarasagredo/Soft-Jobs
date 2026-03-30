const jwt = require("jsonwebtoken");
require("dotenv").config();

const SECRET = process.env.JWT_SECRET;

const AuthMiddleware = (req, res, next) => {
  try {
    const Autorization = req.header("Authorization");
    if (!Autorization) {
      throw { code: 401, message: "Token no proporcionado" };
    }
    const token = Autorization.split(" ")[1];
    const decoded = jwt.verify(token, SECRET);
    req.usuario = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Token inválido" });
  }
};

module.exports = { AuthMiddleware };

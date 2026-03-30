const { Pool } = require("pg");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  port: 5433,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  allowExitOnIdle: true,
});

const verificarCredenciales = async (email, password) => {
  const consulta = "SELECT * FROM usuarios WHERE email = $1";
  const values = [email];
  const result = await pool.query(consulta, values);
  if (!result.rowCount)
    throw {
      code: 404,
      message: "No se encontró ningún usuario con estas credenciales",
    };
  const passwordValida = await bcrypt.compare(
    password,
    result.rows[0].password,
  );
  if (passwordValida) {
    return result.rows[0];
  } else {
    throw { code: 401, message: "Contraseña incorrecta" };
  }
};

const registrarUsuario = async (email, password, rol, lenguage) => {
  const usuarioExistente = await pool.query(
    "SELECT * FROM usuarios WHERE email = $1",
    [email],
  );

  if (usuarioExistente.rowCount > 0) {
    throw {
      code: 409,
      message: "El usuario ya existe",
    };
  }
  try {
    const passwordEncriptada = bcrypt.hashSync(password, 10);
    const values = [email, passwordEncriptada, rol, lenguage];
    const consulta =
      "INSERT INTO usuarios values (DEFAULT, $1, $2, $3, $4) RETURNING id, email, rol, lenguage";
    const result = await pool.query(consulta, values);
    return result.rows;
  } catch (error) {
    console.error("Error al registrar usuario", error);
    return { code: error.code, message: error.message };
  }
};

const obtenerUsuario = async (email) => {
  try {
    const consulta =
      "SELECT id, email, rol, lenguage FROM usuarios WHERE email = $1";
    const values = [email];
    const result = await pool.query(consulta, values);
    if (!result.rowCount) {
      throw {
        code: 404,
        message: "Usuario no encontrado",
      };
    }
    return result.rows[0];
  } catch (error) {
    console.error("Error al obtener usuario", error);
    throw error;
  }
};

module.exports = { verificarCredenciales, registrarUsuario, obtenerUsuario };

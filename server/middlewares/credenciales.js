const validarCredenciales = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({
      code: 400,
      message: "Credenciales incompletas. Se requiere email y contraseña",
    });
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      code: 400,
      message: "Formato de email incorrecto",
    });
  }
  if (password.length < 6) {
    return res.status(400).json({
      code: 400,
      message: "La contraseña debe tener al menos 6 caracteres",
    });
  }
  next();
};

module.exports = {validarCredenciales}
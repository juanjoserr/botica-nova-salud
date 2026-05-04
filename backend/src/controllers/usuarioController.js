const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const pool = require("../config/db");

// Registro de nuevo usuario
exports.registro = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({ error: "Faltan campos requeridos" });
    }

    const connection = await pool.getConnection();

    // Verificar si el email ya existe
    const [existing] = await connection.query(
      "SELECT id FROM usuarios WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      connection.release();
      return res.status(400).json({ error: "El email ya está registrado" });
    }

    // Hashear contraseña
    const passwordHash = await bcrypt.hash(password, 10);

    // Insertar nuevo usuario
    const userRol = rol || "vendedor";
    await connection.query(
      "INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)",
      [nombre, email, passwordHash, userRol]
    );

    connection.release();
    res.json({ mensaje: "Usuario registrado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('🔍 Login attempt:', email);

    if (!email || !password) {
      return res.status(400).json({ error: "Email y contraseña requeridos" });
    }

    const connection = await pool.getConnection();

    // Buscar usuario
    const [usuarios] = await connection.query(
      "SELECT * FROM usuarios WHERE email = ?",
      [email]
    );
    console.log('👤 Users found:', usuarios.length, usuarios[0]?.password?.substring(0,10) + '...');

    if (usuarios.length === 0) {
      connection.release();
      return res.status(401).json({ error: "Usuario o contraseña incorrectos" });
    }

    const usuario = usuarios[0];

    // Verificar contraseña
    const passwordValida = await bcrypt.compare(password, usuario.password);
    console.log('🔑 Password match:', passwordValida);

    if (!passwordValida) {
      connection.release();
      return res.status(401).json({ error: "Usuario o contraseña incorrectos" });
    }

    connection.release();

    // Generar JWT
    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    res.json({
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Obtener perfil del usuario autenticado
exports.perfil = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [usuarios] = await connection.query(
      "SELECT id, nombre, email, rol FROM usuarios WHERE id = ?",
      [req.usuario.id]
    );
    connection.release();

    if (usuarios.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.json(usuarios[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

// COMENTADO TEMPORALMENTE: Hasta que probemos que MongoDB funciona bien
// const sendEmail = require('../utils/sendEmail'); 

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ msg: 'Debe completar nombre, correo y contraseña' });
    }

    // 1. Verificamos que el usuario no exista ya
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'El usuario ya existe' });

    // 2. Creamos la estructura del usuario
    user = new User({ name, email, password });

    // 3. Encriptamos la contraseña
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    // 4. Generamos el token de verificación (Lo dejamos porque el modelo User lo pide)
    const verificationToken = crypto.randomBytes(20).toString('hex');
    user.verificationToken = crypto.createHash('sha256').update(verificationToken).digest('hex');

    // 5. ¡GUARDAMOS EN LA BASE DE DATOS!
    await user.save();

    // --- BLOQUE DE CORREO COMENTADO TEMPORALMENTE ---
    /*
    const verifyUrl = `http://localhost:5173/verify/${verificationToken}`;
    const message = `
      <h2>¡Bienvenido a Notan de Una, ${name}! 💸</h2>
      <p>Para empezar a controlar tus gastos sin dar tantas vueltas, por favor verifica tu cuenta haciendo clic en el botón de abajo:</p>
      <a href="${verifyUrl}" style="background-color:#00E56A; color:black; padding:10px 20px; text-decoration:none; font-weight:bold; border-radius:5px; display:inline-block; margin-top:10px;">
        Verificar mi cuenta
      </a>
    `;
    await sendEmail({ email: user.email, subject: 'Verifica tu cuenta - Notan de Una', message });
    */

    // 6. Respuesta temporal para confirmar que guardó en Mongo
    res.status(201).json({ msg: '¡Registro exitoso! Guardado en MongoDB de una.' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: error.message || 'Error en el servidor' });
  }
};

exports.verifyEmail = async (req, res) => {
  try {
    const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');
    const user = await User.findOne({ verificationToken: hashedToken });

    if (!user) return res.status(400).json({ msg: 'Token inválido o expirado' });

    user.isVerified = true;
    user.verificationToken = undefined;
    await user.save();

    res.status(200).json({ msg: 'Cuenta verificada correctamente. Ya puedes iniciar sesión.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: error.message || 'Error en el servidor' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Credenciales inválidas' });

    // NOTA: Como desactivamos el correo por ahora, puedes comentar la siguiente línea 
    // si quieres probar hacer login de inmediato tras registrarte.
    // if (!user.isVerified) return res.status(401).json({ msg: 'Por favor verifica tu correo primero' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Credenciales inválidas' });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });

    res.status(200).json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: error.message || 'Error en el servidor' });
  }
};
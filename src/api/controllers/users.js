const bcrypt = require("bcrypt");
const User = require("../models/Users");
const { generateSign } = require("../../config/jwt");

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        error: " Email ya resgistrado",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });

    const userSaved = await newUser.save();
    return res
      .status(201)
      .json({ message: "Usuario registrado correctamente" });
  } catch (error) {
    console.error("Error al registrar el usuario:", error);
    return res
      .status(400)
      .json({
        error: "No se pudo registrar el usuario. Revisa los datos enviados.",
      });
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(401)
        .json({ error: "Usuario o contraseña incorrectos" });
    }
    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({ error: "Usuario o contraseña incorretos" });
    }
    const token = generateSign(user._id);
    return res.status(200).json({
      token,
      user: {
        ...user._doc,
        password: null,
      },
    });
  } catch (error) {
    console.error("Error al iniciar sesión:", error);
    return res
      .status(400)
      .json({ error: "No se pudo iniciar sesión. Inténtalo más tarde." });
  }
};

const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password");
    return res.status(200).json(users);
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    return res
      .status(500)
      .json({
        error: "No se pudieron obtener los usuarios. Inténtalo más tarde.",
      });
  }
};

const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id).select("-password").populate("books");
    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado." });
    }
    return res.status(200).json(user);
  } catch (error) {
    console.error("Error al obtener el usuario:", error);
    return res
      .status(500)
      .json({ error: "No se pudo obtener el usuario. Inténtalo más tarde." });
  }
};

const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { books, role, ...otherData } = req.body;
    const update = { $set: otherData };
    if (books && Array.isArray(books) && books.length > 0) {
      update.$addToSet = { books: { $each: books } };
    }

    const finalUser = await User.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    })
      .select("-password")
      .populate("books");

    if (!finalUser) {
      return res.status(404).json({ error: "Usuario no encontrado." });
    }

    return res.status(200).json(finalUser);
  } catch (error) {
    console.error("Error al actualizar el usuario:", error);
    return res
      .status(400)
      .json({
        error: "No se pudo actualizar el usuario. Revisa los datos enviados.",
      });
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    const isAdmin = req.user.role === "admin";
    const isSelf = req.user._id.toString() === id;

    if (!isAdmin && !isSelf) {
      return res
        .status(403)
        .json({ error: "Solo puedes eliminar tu propia cuenta." });
    }

    const userDeleted = await User.findByIdAndDelete(id);
    if (!userDeleted) {
      return res.status(404).json({ error: "Usuario no encontrado." });
    }
    return res
      .status(200)
      .json({ message: "Usuario eliminado correctamente." });
  } catch (error) {
    console.error("Error al eliminar el usuario:", error);
    return res
      .status(500)
      .json({ error: "No se pudo eliminar el usuario. Inténtalo más tarde." });
  }
};

module.exports = {
  register,
  login,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
};

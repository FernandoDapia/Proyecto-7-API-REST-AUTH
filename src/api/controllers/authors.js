const Author = require("../models/Author");

const getAuthors = async (req, res, next) => {
  try {
    const authors = await Author.find().populate("books");
    return res.status(200).json(authors);
  } catch (error) {
    return res.status(500).json({
      message: "No se pudieron obtener los autores. Inténtalo más tarde.",
      error: error.message,
    });
  }
};

const getAuthorById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const author = await Author.findById(id).populate("books");
    if (!author) {
      return res.status(404).json({ message: "Autor no encontrado." });
    }
    return res.status(200).json(author);
  } catch (error) {
    return res.status(500).json({
      message: "No se pudo obtener el autor. Inténtalo más tarde.",
      error: error.message,
    });
  }
};

const postAuthor = async (req, res, next) => {
  try {
    const newAuthor = new Author(req.body);
    const authorSaved = await newAuthor.save();
    return res.status(201).json(authorSaved);
  } catch (error) {
    return res.status(400).json({
      message: "No se pudo crear el autor. Revisa los datos enviados.",
      error: error.message,
    });
  }
};

const putAuthor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { books, ...otherData } = req.body;
    const update = { $set: otherData };
    if (books && Array.isArray(books) && books.length > 0) {
      update.$addToSet = { books: { $each: books } };
    }

    const finalAuthor = await Author.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    }).populate("books");

    if (!finalAuthor) {
      return res.status(404).json({ message: "Autor no encontrado." });
    }
    return res.status(200).json(finalAuthor);
  } catch (error) {
    return res.status(400).json({
      message: "No se pudo actualizar el autor. Revisa los datos enviados.",
      error: error.message,
    });
  }
};

const deleteAuthor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const authorDeleted = await Author.findByIdAndDelete(id);
    if (!authorDeleted) {
      return res.status(404).json({ message: "Autor no encontrado." });
    }
    return res.status(200).json({ message: "Autor eliminado correctamente." });
  } catch (error) {
    return res.status(500).json({
      message: "No se pudo eliminar el autor. Inténtalo más tarde.",
      error: error.message,
    });
  }
};

module.exports = {
  getAuthors,
  getAuthorById,
  postAuthor,
  putAuthor,
  deleteAuthor,
};

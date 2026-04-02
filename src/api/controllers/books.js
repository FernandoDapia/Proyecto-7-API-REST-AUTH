const Book = require("../models/Book");

const getBooks = async (req, res, next) => {
  try {
    const books = await Book.find().populate("author");
    return res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({
      message: "No se pudieron obtener los libros. Inténtalo más tarde.",
      error: error.message,
    });
  }
};

const getBookById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id).populate("author");
    if (!book) {
      return res.status(404).json({ message: "Libro no encontrado." });
    }
    return res.status(200).json(book);
  } catch (error) {
    return res.status(500).json({
      message: "No se pudo obtener el libro. Inténtalo más tarde.",
      error: error.message,
    });
  }
};

const getBooksByGenre = async (req, res, next) => {
  try {
    const { genre } = req.params;
    const books = await Book.find({ genre }).populate("author");
    return res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({
      message: "No se pudieron obtener los libros. Inténtalo más tarde.",
      error: error.message,
    });
  }
};

const postBook = async (req, res, next) => {
  try {
    const newBook = new Book(req.body);
    const bookSaved = await newBook.save();
    return res.status(201).json(bookSaved);
  } catch (error) {
    return res.status(400).json({
      message: "No se pudo crear el libro. Revisa los datos enviados.",
      error: error.message,
    });
  }
};

const putBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const bookUpdated = await Book.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    }).populate("author");
    if (!bookUpdated) {
      return res.status(404).json({ message: "Libro no encontrado." });
    }
    return res.status(200).json(bookUpdated);
  } catch (error) {
    return res.status(400).json({
      message: "No se pudo actualizar el libro. Revisa los datos enviados.",
      error: error.message,
    });
  }
};

const deleteBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const bookDeleted = await Book.findByIdAndDelete(id);
    if (!bookDeleted) {
      return res.status(404).json({ message: "Libro no encontrado." });
    }
    return res.status(200).json({ message: "Libro eliminado correctamente." });
  } catch (error) {
    return res.status(500).json({
      message: "No se pudo eliminar el libro. Inténtalo más tarde.",
      error: error.message,
    });
  }
};

module.exports = {
  getBooks,
  getBookById,
  getBooksByGenre,
  postBook,
  putBook,
  deleteBook,
};

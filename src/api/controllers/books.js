const Book = require("../models/Book");

const getBooks = async (req, res, next) => {
  try {
    const books = await Book.find().populate("author");
    return res.status(200).json(books);
  } catch (error) {
    console.error("Error al obtener libros:", error);
    return res.status(500).json({ error: "No se pudieron obtener los libros. Inténtalo más tarde." });
  }
};

const getBookById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id).populate("author");
    if (!book) {
      return res.status(404).json({ error: "Libro no encontrado." });
    }
    return res.status(200).json(book);
  } catch (error) {
    console.error("Error al obtener el libro:", error);
    return res.status(500).json({ error: "No se pudo obtener el libro. Inténtalo más tarde." });
  }
};

const getBooksByGenre = async (req, res, next) => {
  try {
    const { genre } = req.params;
    const books = await Book.find({ genre }).populate("author");
    return res.status(200).json(books);
  } catch (error) {
    console.error("Error al obtener libros por género:", error);
    return res.status(500).json({ error: "No se pudieron obtener los libros. Inténtalo más tarde." });
  }
};

const postBook = async (req, res, next) => {
  try {
    const newBook = new Book(req.body);
    const bookSaved = await newBook.save();
    return res.status(201).json(bookSaved);
  } catch (error) {
    console.error("Error al crear el libro:", error);
    return res.status(400).json({ error: "No se pudo crear el libro. Revisa los datos enviados." });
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
      return res.status(404).json({ error: "Libro no encontrado." });
    }
    return res.status(200).json(bookUpdated);
  } catch (error) {
    console.error("Error al actualizar el libro:", error);
    return res.status(400).json({ error: "No se pudo actualizar el libro. Revisa los datos enviados." });
  }
};

const deleteBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const bookDeleted = await Book.findByIdAndDelete(id);
    if (!bookDeleted) {
      return res.status(404).json({ error: "Libro no encontrado." });
    }
    return res.status(200).json({ message: "Libro eliminado correctamente." });
  } catch (error) {
    console.error("Error al eliminar el libro:", error);
    return res.status(500).json({ error: "No se pudo eliminar el libro. Inténtalo más tarde." });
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

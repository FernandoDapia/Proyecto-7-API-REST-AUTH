const Author = require("../models/Author");

const getAuthors = async (req, res, next) => {
  try {
    const authors = await Author.find().populate("books");
    return res.status(200).json(authors);
  } catch (error) {
    console.error("Error al obtener autores:", error);
    return res.status(500).json({ error: "No se pudieron obtener los autores. Inténtalo más tarde." });
  }
};

const getAuthorById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const author = await Author.findById(id).populate("books");
    if (!author) {
      return res.status(404).json({ error: "Autor no encontrado." });
    }
    return res.status(200).json(author);
  } catch (error) {
    console.error("Error al obtener el autor:", error);
    return res.status(500).json({ error: "No se pudo obtener el autor. Inténtalo más tarde." });
  }
};

const postAuthor = async (req, res, next) => {
  try {
    const newAuthor = new Author(req.body);
    const authorSaved = await newAuthor.save();
    return res.status(201).json(authorSaved);
  } catch (error) {
    console.error("Error al crear el autor:", error);
    return res.status(400).json({ error: "No se pudo crear el autor. Revisa los datos enviados." });
  }
};

const putAuthor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { books, ...otherData } = req.body;
    const authorUpdate = await Author.findByIdAndUpdate(id, otherData, {
      new: true,
      runValidators: true,
    }).populate("books");

    if (!authorUpdate) {
      return res.status(404).json({ error: "Author not found" });
    }
    if (books && Array.isArray(books) && books.length > 0) {
      await Author.findByIdAndUpdate(id, {
        $addToSet: { books: { $each: books } },
      });
    }
    const finalAuthor = await Author.findById(id).populate("books");
    return res.status(200).json(finalAuthor);
  } catch (error) {
    console.error("Error al actualizar el autor:", error);
    return res.status(400).json({ error: "No se pudo actualizar el autor. Revisa los datos enviados." });
  }
};

const deleteAuthor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const authorDeleted = await Author.findByIdAndDelete(id);
    if (!authorDeleted) {
      return res.status(404).json({ error: "Autor no encontrado." });
    }
    return res.status(200).json({ message: "Autor eliminado correctamente." });
  } catch (error) {
    console.error("Error al eliminar el autor:", error);
    return res.status(500).json({ error: "No se pudo eliminar el autor. Inténtalo más tarde." });
  }
};

module.exports = {
  getAuthors,
  getAuthorById,
  postAuthor,
  putAuthor,
  deleteAuthor,
};

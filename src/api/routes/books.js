const {
    getBooks,
  getBookById,
  getBooksByGenre,
  postBook,
  putBook,
  deleteBook,
} = require("../controllers/books")

const { isAuth, isAdmin } = require("../../middlewares/auth")

const booksRouter = require("express").Router()

booksRouter.get("/genre/:genre", getBooksByGenre)
booksRouter.get("/:id", getBookById)
booksRouter.get("/", getBooks)
booksRouter.post("/", isAuth, isAdmin, postBook)
booksRouter.put("/:id", isAuth, isAdmin, putBook)
booksRouter.delete("/:id", isAuth, isAdmin, deleteBook)

module.exports = booksRouter




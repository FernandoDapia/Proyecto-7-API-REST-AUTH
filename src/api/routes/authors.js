const {
  getAuthors,
  getAuthorById,
  postAuthor,
  putAuthor,
  deleteAuthor,
} = require("../controllers/authors");

const { isAuth, isAdmin } = require("../../middlewares/auth");

const authorsRouter = require("express").Router();

authorsRouter.get("/", getAuthors);
authorsRouter.get("/:id", getAuthorById);
authorsRouter.post("/", isAuth, isAdmin, postAuthor);
authorsRouter.put("/:id", isAuth, isAdmin, putAuthor);
authorsRouter.delete("/:id", isAuth, isAdmin, deleteAuthor);

module.exports = authorsRouter;

const {
  register,
  login,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/users");

const { isAuth, isAdmin } = require("../../middlewares/auth");

const userRouter = require("express").Router();

userRouter.post("/register", register);
userRouter.post("/login", login);
userRouter.get("/", isAuth, isAdmin, getUsers);
userRouter.get("/:id", isAuth, getUserById);
userRouter.put("/:id", isAuth, updateUser);
userRouter.delete("/:id", isAuth, deleteUser);

module.exports = userRouter;

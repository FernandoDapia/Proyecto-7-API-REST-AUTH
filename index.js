require ("dotenv").config()
const express = require("express")
const cors = require("cors")

const { connectDB } = require("./src/config/db")
const booksRouter = require("./src/api/routes/books");
const authorsRouter = require("./src/api/routes/authors");
const usersRouter = require("./src/api/routes/users");

const app = express()
const PORT = process.env.PORT || 3000;

app.use(express.json())
app.use(cors())

connectDB()

app.use("/api/v1/books", booksRouter);
app.use("/api/v1/authors", authorsRouter);
app.use("/api/v1/users", usersRouter);


app.use("/{*path}", (req, res, next) => {
  return res.status(404).json("Route not found")
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

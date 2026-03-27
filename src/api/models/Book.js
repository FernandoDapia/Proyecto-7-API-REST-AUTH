const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    image: {
      type: String,
      required: [true, "Image is required"],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
    },
    genre: {
      type: String,
      required: [true, "Genre is required"],
      enum: [
        "fiction",
        "non-fiction",
        "mystery",
        "fantasy",
        "biography",
        "science",
      ],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Author",
    },
  },
  {
    timestamps: true,
    collection: "books",
  },
);

const Book = mongoose.model("Book", bookSchema, "books");
module.exports = Book;

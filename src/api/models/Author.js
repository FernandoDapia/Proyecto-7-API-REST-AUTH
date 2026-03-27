const mongoose = require("mongoose");

const authorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    nationality: {
      type: String,
      required: [true, "Nationality is required"],
    },

    image: {
      type: String,
    },
    books: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
      },
    ],
  },
  {
    timestamps: true,
    collection: "authors",
  },
);

const Author = mongoose.model("Author", authorSchema, "authors");

module.exports = Author;

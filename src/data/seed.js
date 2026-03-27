
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
require("dotenv").config({ path: require("path").resolve(__dirname, "../../.env") });

const { connectDB } = require("../config/db");
const User = require("../api/models/Users");
const Book = require("../api/models/Book");
const Author = require("../api/models/Author");

const seed = async () => {
  try {

    await connectDB();
    console.log("📦 Conectado a la base de datos");

    await User.deleteMany();
    await Book.deleteMany();
    await Author.deleteMany();
    console.log("🗑️ Datos anteriores borrados");

    const authorsData = [
      {
        name: "Gabriel García Márquez",
        nationality: "Colombian",
        image: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Gabo.jpg",
      },
      {
        name: "J.K. Rowling",
        nationality: "British",
        image: "https://upload.wikimedia.org/wikipedia/commons/5/5d/J._K._Rowling_2010.jpg",
      },
      {
        name: "George Orwell",
        nationality: "British",
        image: "https://upload.wikimedia.org/wikipedia/commons/7/7e/George_Orwell_press_photo.jpg",
      },
    ];

    const authors = await Author.insertMany(authorsData);
    console.log("✅ Autores creados");

  
    const booksData = [
      {
        title: "One Hundred Years of Solitude",
        image: "https://covers.openlibrary.org/b/id/8701285-L.jpg",
        price: "15.99",
        genre: "fiction",
        author: authors[0]._id,
      },
      {
        title: "Love in the Time of Cholera",
        image: "https://covers.openlibrary.org/b/id/8225261-L.jpg",
        price: "13.99",
        genre: "fiction",
        author: authors[0]._id,
      },
      {
        title: "Harry Potter and the Philosopher's Stone",
        image: "https://covers.openlibrary.org/b/id/10110415-L.jpg",
        price: "12.99",
        genre: "fantasy",
        author: authors[1]._id,
      },
      {
        title: "Harry Potter and the Chamber of Secrets",
        image: "https://covers.openlibrary.org/b/id/8267089-L.jpg",
        price: "12.99",
        genre: "fantasy",
        author: authors[1]._id,
      },
      {
        title: "1984",
        image: "https://covers.openlibrary.org/b/id/8575708-L.jpg",
        price: "10.99",
        genre: "fiction",
        author: authors[2]._id,
      },
      {
        title: "Animal Farm",
        image: "https://covers.openlibrary.org/b/id/8291501-L.jpg",
        price: "9.99",
        genre: "fiction",
        author: authors[2]._id,
      },
    ];

    const books = await Book.insertMany(booksData);
    console.log("✅ Libros creados");

    
    const usersData = [
      {
        name: "Admin User",
        email: "admin@test.com",
        password: await bcrypt.hash("admin123", 10),
        role: "admin",
        books: [books[0]._id, books[2]._id],
      },
      {
        name: "Normal User",
        email: "user@test.com",
        password: await bcrypt.hash("user123", 10),
        role: "user",
        books: [books[4]._id],
      },
    ];

    await User.insertMany(usersData);
    console.log("✅ Usuarios creados");

   
    await Author.findByIdAndUpdate(authors[0]._id, {
      $addToSet: { books: { $each: [books[0]._id, books[1]._id] } },
    });
    await Author.findByIdAndUpdate(authors[1]._id, {
      $addToSet: { books: { $each: [books[2]._id, books[3]._id] } },
    });
    await Author.findByIdAndUpdate(authors[2]._id, {
      $addToSet: { books: { $each: [books[4]._id, books[5]._id] } },
    });
    console.log("✅ Autores actualizados con sus libros");

    console.log("🌱 Seed completado con éxito!");
    process.exit(0);

  } catch (error) {
    console.error("❌ Error en seed:", error);
    process.exit(1);
  }
};

seed();

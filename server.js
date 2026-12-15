
const express = require("express");

const app = express();

const PORT = 3000;

// Middleware to read JSON request bodies
app.use(express.json());

// In-memory book storage
let books = [
    {
        id: 1,
        title: "Atomic Habits",
        author: "James Clear"
    },
    {
        id: 2,
        title: "The Alchemist",
        author: "Paulo Coelho"
    }
];

// Generate the next unique ID
let nextId = 3;


// 1. GET - Retrieve all books
app.get("/books", (req, res) => {
    res.status(200).json(books);
});


// 2. POST - Add a new book
app.post("/books", (req, res) => {

    const { title, author } = req.body;

    // Validate input
    if (!title || !author) {
        return res.status(400).json({
            message: "Title and author are required"
        });
    }

    const newBook = {
        id: nextId++,
        title: title,
        author: author
    };

    books.push(newBook);

    res.status(201).json({
        message: "Book added successfully",
        book: newBook
    });
});


// 3. PUT - Update an existing book
app.put("/books/:id", (req, res) => {

    const id = Number(req.params.id);

    const { title, author } = req.body;

    // Find the book
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    if (!title || !author) {
        return res.status(400).json({
            message: "Title and author are required"
        });
    }

    // Update book details
    book.title = title;
    book.author = author;

    res.status(200).json({
        message: "Book updated successfully",
        book: book
    });
});


// 4. DELETE - Remove a book
app.delete("/books/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    const deletedBook = books.splice(index, 1);

    res.status(200).json({
        message: "Book deleted successfully",
        book: deletedBook[0]
    });
});


// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

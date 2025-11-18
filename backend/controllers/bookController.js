import Book from "../models/Book.js";

export const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ message: "Server Error: " + err.message });
  }
};

export const getBookById = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.status(200).json(book);
  } catch (err) {
    res.status(500).json({ message: "Server Error: " + err.message });
  }
};

export const createBook = async (req, res) => {
  try {
    const { title, author } = req.body;
    const newBook = await Book.create({ title, author });
    res.status(201).json(newBook);
  } catch (err) {
    res.status(500).json({ message: "Server Error: " + err.message });
  }
};

export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Book.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Book not found" });
    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ message: "Server Error: " + err.message });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const removed = await Book.findByIdAndDelete(id);
    if (!removed) return res.status(404).json({ message: "Book not found" });
    res.status(200).json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server Error: " + err.message });
  }
};

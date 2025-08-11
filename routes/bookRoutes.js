import express from 'express';
import { getAllBooks, getBookById, addBook, updateBook, deleteBook } from '../services/bookService.js';
import { bookEmitter } from '../events/bookEvents.js';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// GET /books
router.get('/', async (req, res) => {
    const books = await getAllBooks();
    res.json(books);
});

// GET /books/:id
router.get('/:id', async (req, res) => {
    const book = await getBookById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
});

// POST /books
router.post('/', async (req, res) => {
    const { title, author } = req.body;
    if (!title || !author) {
        return res.status(400).json({ message: 'Title and author are required' });
    }
    const newBook = { id: uuidv4(), title, author };
    await addBook(newBook);
    bookEmitter.emit('bookAdded', newBook);
    res.status(201).json(newBook);
});

// PUT /books/:id
router.put('/:id', async (req, res) => {
    const updated = await updateBook(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Book not found' });
    bookEmitter.emit('bookUpdated', { id: req.params.id, ...req.body });
    res.json({ message: 'Book updated successfully' });
});

// DELETE /books/:id
router.delete('/:id', async (req, res) => {
    const deleted = await deleteBook(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Book not found' });
    bookEmitter.emit('bookDeleted', req.params.id);
    res.json({ message: 'Book deleted successfully' });
});

export default router;

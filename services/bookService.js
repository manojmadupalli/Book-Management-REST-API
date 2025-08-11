import { promises as fs } from 'fs';
import path from 'path';

const filePath = path.resolve('./data/books.json');

async function readBooks() {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
}

async function writeBooks(books) {
    await fs.writeFile(filePath, JSON.stringify(books, null, 2));
}

export async function getAllBooks() {
    return await readBooks();
}

export async function getBookById(id) {
    const books = await readBooks();
    return books.find(book => book.id === id);
}

export async function addBook(book) {
    const books = await readBooks();
    books.push(book);
    await writeBooks(books);
}

export async function updateBook(id, updatedDetails) {
    const books = await readBooks();
    const index = books.findIndex(book => book.id === id);
    if (index === -1) return false;

    books[index] = { ...books[index], ...updatedDetails };
    await writeBooks(books);
    return true;
}

export async function deleteBook(id) {
    const books = await readBooks();
    const filtered = books.filter(book => book.id !== id);
    if (filtered.length === books.length) return false;

    await writeBooks(filtered);
    return true;
}

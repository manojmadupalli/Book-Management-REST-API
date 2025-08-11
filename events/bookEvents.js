import EventEmitter from 'events';

class BookEmitter extends EventEmitter {}
export const bookEmitter = new BookEmitter();

bookEmitter.on('bookAdded', (book) => {
    console.log(`📚 Book Added: ${book.title} by ${book.author}`);
});

bookEmitter.on('bookUpdated', (book) => {
    console.log(`✏️ Book Updated: ID ${book.id}`);
});

bookEmitter.on('bookDeleted', (id) => {
    console.log(`🗑️ Book Deleted: ID ${id}`);
});

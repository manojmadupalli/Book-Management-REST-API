import express from 'express';
import bookRoutes from './routes/bookRoutes.js';

const app = express();
app.use(express.json());

// Root route
app.get('/', (req, res) => {
    res.json({ message: "Welcome to Book Management API" });
});

// API routes
app.use('/books', bookRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

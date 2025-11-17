// Import Express
const express = require('express');

// Initialize Express app
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// =============================
// IN-MEMORY DATA STORAGE
// =============================

let books = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
    { id: 2, title: '1984', author: 'George Orwell' },
    { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee' }
];

let nextId = 4;

// =============================
// MIDDLEWARE
// =============================

// Logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// =============================
// ROUTES - CRUD OPERATIONS
// =============================

// GET /books - Get all books
app.get('/books', (req, res) => {
    try {
        res.status(200).json({
            success: true,
            message: 'Books retrieved successfully',
            data: books,
            count: books.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving books',
            error: error.message
        });
    }
});

// GET /books/:id - Get a single book by ID
app.get('/books/:id', (req, res) => {
    try {
        const bookId = parseInt(req.params.id);
        const book = books.find(b => b.id === bookId);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: `Book with ID ${bookId} not found`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Book retrieved successfully',
            data: book
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving book',
            error: error.message
        });
    }
});

// POST /books - Create a new book
app.post('/books', (req, res) => {
    try {
        const { title, author } = req.body;

        // Validation
        if (!title || !author) {
            return res.status(400).json({
                success: false,
                message: 'Title and author are required fields'
            });
        }

        // Create new book object
        const newBook = {
            id: nextId++,
            title: title.trim(),
            author: author.trim()
        };

        // Add to books array
        books.push(newBook);

        res.status(201).json({
            success: true,
            message: 'Book created successfully',
            data: newBook
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating book',
            error: error.message
        });
    }
});

// PUT /books/:id - Update a book by ID
app.put('/books/:id', (req, res) => {
    try {
        const bookId = parseInt(req.params.id);
        const { title, author } = req.body;

        // Find the book
        const book = books.find(b => b.id === bookId);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: `Book with ID ${bookId} not found`
            });
        }

        // Validation
        if (!title && !author) {
            return res.status(400).json({
                success: false,
                message: 'At least one field (title or author) is required for update'
            });
        }

        // Update fields if provided
        if (title) {
            book.title = title.trim();
        }
        if (author) {
            book.author = author.trim();
        }

        res.status(200).json({
            success: true,
            message: 'Book updated successfully',
            data: book
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating book',
            error: error.message
        });
    }
});

// DELETE /books/:id - Delete a book by ID
app.delete('/books/:id', (req, res) => {
    try {
        const bookId = parseInt(req.params.id);
        const bookIndex = books.findIndex(b => b.id === bookId);

        if (bookIndex === -1) {
            return res.status(404).json({
                success: false,
                message: `Book with ID ${bookId} not found`
            });
        }

        // Remove the book
        const deletedBook = books.splice(bookIndex, 1);

        res.status(200).json({
            success: true,
            message: 'Book deleted successfully',
            data: deletedBook[0]
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting book',
            error: error.message
        });
    }
});

// =============================
// HEALTH CHECK ENDPOINT
// =============================

// GET / - Health check
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Book API is running',
        version: '1.0.0'
    });
});

// =============================
// ERROR HANDLING
// =============================

// 404 Not Found middleware
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.path} not found`
    });
});

// Global error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: err.message
    });
});

// =============================
// START SERVER
// =============================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`\n========================================`);
    console.log(`✅ Book API Server Running`);
    console.log(`🚀 Server is listening on http://localhost:${PORT}`);
    console.log(`📚 Base URL: http://localhost:${PORT}/books`);
    console.log(`========================================\n`);
    console.log('Available Endpoints:');
    console.log('  GET    /              - Health check');
    console.log('  GET    /books         - Get all books');
    console.log('  GET    /books/:id     - Get book by ID');
    console.log('  POST   /books         - Create new book');
    console.log('  PUT    /books/:id     - Update book by ID');
    console.log('  DELETE /books/:id     - Delete book by ID');
    console.log(`\n⏳ Ready to accept requests...\n`);
});

// Handle server errors
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

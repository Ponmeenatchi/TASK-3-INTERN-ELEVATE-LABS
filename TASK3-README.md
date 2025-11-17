# Book REST API - README

## 📌 Project Overview

A simple yet complete **REST API for managing books** built with **Node.js and Express.js**. This project demonstrates core REST API concepts, CRUD operations, HTTP methods, middleware, and error handling without requiring a database (data stored in memory).

**Project Type:** Web Development Internship Task 3  
**Internship Program:** ElevateLabs - Web Development Internship (MSME, Govt. of India)

---

## ✨ Features

### Core Functionality
- ✅ **GET /books** - Retrieve all books with count
- ✅ **GET /books/:id** - Get a specific book by ID
- ✅ **POST /books** - Create a new book
- ✅ **PUT /books/:id** - Update an existing book
- ✅ **DELETE /books/:id** - Delete a book
- ✅ **GET /** - Health check endpoint

### Technical Features
- 🛡️ **Input Validation** - Validates required fields before processing
- 📋 **Structured Responses** - Consistent JSON response format
- ⚡ **Middleware** - Request logging and JSON parsing
- 🔍 **Error Handling** - Proper HTTP status codes and error messages
- 📊 **HTTP Status Codes** - RESTful status codes (200, 201, 400, 404, 500)
- 🧪 **Testable** - Easy to test with Postman or curl

---

## 🛠️ Prerequisites

Before you start, make sure you have installed:

1. **Node.js** (Download from https://nodejs.org/)
   - Choose LTS version
   - Verify installation: `node --version`

2. **npm** (Comes with Node.js)
   - Verify installation: `npm --version`

3. **Code Editor** (VS Code)
   - Download from https://code.visualstudio.com/

4. **Postman** (For testing)
   - Download from https://www.postman.com/downloads/

---

## 📁 Project Structure

```
book-api/
├── server.js              # Main Express server
├── package.json           # Project dependencies
├── POSTMAN_TESTING.js     # Testing guide and curl commands
├── README.md              # This file
└── .gitignore             # Files to ignore in Git
```

---

## 🚀 Getting Started

### Step 1: Create Project Folder

```bash
mkdir book-api
cd book-api
```

### Step 2: Initialize Node.js Project

```bash
npm init -y
```

This creates a `package.json` file. Copy the provided `package.json` content into your file.

### Step 3: Install Dependencies

```bash
npm install express
```

For development (optional - auto-restart on file changes):
```bash
npm install --save-dev nodemon
```

### Step 4: Create Server File

Create a file named `server.js` and copy the provided server code into it.

### Step 5: Start the Server

Using Node.js:
```bash
node server.js
```

Or with nodemon (if installed):
```bash
npm run dev
```

### Expected Output:

```
========================================
✅ Book API Server Running
🚀 Server is listening on http://localhost:3000
📚 Base URL: http://localhost:3000/books
========================================

Available Endpoints:
  GET    /              - Health check
  GET    /books         - Get all books
  GET    /books/:id     - Get book by ID
  POST   /books         - Create new book
  PUT    /books/:id     - Update book by ID
  DELETE /books/:id     - Delete book by ID

⏳ Ready to accept requests...
```

---

## 🧪 Testing the API

### Option 1: Using Postman (Recommended for Beginners)

1. **Open Postman**

2. **Test GET /books**:
   - Method: `GET`
   - URL: `http://localhost:3000/books`
   - Click "Send"

3. **Test POST /books** (Create a book):
   - Method: `POST`
   - URL: `http://localhost:3000/books`
   - Go to "Body" tab → Select "raw" → Select "JSON"
   - Enter:
   ```json
   {
     "title": "The Hobbit",
     "author": "J.R.R. Tolkien"
   }
   ```
   - Click "Send"

4. **Test PUT /books/1** (Update a book):
   - Method: `PUT`
   - URL: `http://localhost:3000/books/1`
   - Body (JSON):
   ```json
   {
     "title": "The Great Gatsby (Revised Edition)",
     "author": "F. Scott Fitzgerald"
   }
   ```
   - Click "Send"

5. **Test DELETE /books/1**:
   - Method: `DELETE`
   - URL: `http://localhost:3000/books/1`
   - Click "Send"

### Option 2: Using curl in Terminal

```bash
# Get all books
curl http://localhost:3000/books

# Get a single book
curl http://localhost:3000/books/1

# Create a new book
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{"title":"The Hobbit","author":"J.R.R. Tolkien"}'

# Update a book
curl -X PUT http://localhost:3000/books/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"The Great Gatsby (Updated)","author":"F. Scott Fitzgerald"}'

# Delete a book
curl -X DELETE http://localhost:3000/books/1
```

---

## 📊 API Endpoints Documentation

### 1. Health Check

**Request:**
```
GET http://localhost:3000/
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Book API is running",
  "version": "1.0.0"
}
```

---

### 2. Get All Books

**Request:**
```
GET http://localhost:3000/books
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Books retrieved successfully",
  "data": [
    {
      "id": 1,
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald"
    },
    {
      "id": 2,
      "title": "1984",
      "author": "George Orwell"
    }
  ],
  "count": 2
}
```

---

### 3. Get Single Book by ID

**Request:**
```
GET http://localhost:3000/books/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Book retrieved successfully",
  "data": {
    "id": 1,
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald"
  }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Book with ID 999 not found"
}
```

---

### 4. Create a New Book

**Request:**
```
POST http://localhost:3000/books
Content-Type: application/json

{
  "title": "The Catcher in the Rye",
  "author": "J.D. Salinger"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Book created successfully",
  "data": {
    "id": 4,
    "title": "The Catcher in the Rye",
    "author": "J.D. Salinger"
  }
}
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Title and author are required fields"
}
```

---

### 5. Update a Book

**Request:**
```
PUT http://localhost:3000/books/1
Content-Type: application/json

{
  "title": "The Great Gatsby (Updated)",
  "author": "F. Scott Fitzgerald"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Book updated successfully",
  "data": {
    "id": 1,
    "title": "The Great Gatsby (Updated)",
    "author": "F. Scott Fitzgerald"
  }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Book with ID 999 not found"
}
```

---

### 6. Delete a Book

**Request:**
```
DELETE http://localhost:3000/books/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Book deleted successfully",
  "data": {
    "id": 1,
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald"
  }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Book with ID 1 not found"
}
```

---

## 📚 Code Breakdown

### Express Basics

```javascript
// Import Express
const express = require('express');

// Create Express app
const app = express();

// Middleware to parse JSON
app.use(express.json());
```

### Route Handling

```javascript
// Define a GET route
app.get('/books', (req, res) => {
    // Handle request
    res.status(200).json({ data: books });
});
```

### HTTP Methods Used

| Method | Purpose | Example |
|--------|---------|---------|
| **GET** | Retrieve data | `/books` - get all books |
| **POST** | Create new data | `/books` - create a book |
| **PUT** | Update existing data | `/books/:id` - update a book |
| **DELETE** | Remove data | `/books/:id` - delete a book |

### Status Codes

| Code | Meaning | When to use |
|------|---------|------------|
| **200** | OK | Successful GET, PUT, DELETE |
| **201** | Created | Successful POST (resource created) |
| **400** | Bad Request | Invalid input or missing fields |
| **404** | Not Found | Resource doesn't exist |
| **500** | Server Error | Unexpected server error |

### Middleware Explained

```javascript
// JSON parsing middleware
app.use(express.json());

// Custom logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next(); // Pass control to next middleware/route
});
```

### Error Handling

```javascript
// Try-catch for error handling
try {
    // Execute code
} catch (error) {
    res.status(500).json({
        success: false,
        message: 'Error message',
        error: error.message
    });
}

// 404 Not Found handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route not found`
    });
});
```

---

## ❓ Interview Questions & Answers

### 1. What is REST?
**Answer:** REST (Representational State Transfer) is an architectural style for building web services. It uses standard HTTP methods (GET, POST, PUT, DELETE) to perform operations on resources identified by URLs/URIs.

### 2. What are HTTP methods and their use?
**Answer:**
- **GET** - Retrieve data (safe, idempotent)
- **POST** - Create new data (not idempotent)
- **PUT** - Update existing data (idempotent)
- **DELETE** - Remove data (idempotent)
- **PATCH** - Partial update

### 3. How do you handle routes in Express?
**Answer:**
```javascript
app.get('/path', (req, res) => {
    // Handle GET request
});

app.post('/path', (req, res) => {
    // Handle POST request
});

app.put('/path/:id', (req, res) => {
    // Handle PUT request with parameter
    const id = req.params.id;
});

app.delete('/path/:id', (req, res) => {
    // Handle DELETE request
});
```

### 4. What is middleware in Express?
**Answer:** Middleware are functions that execute during the request-response cycle. They have access to `req`, `res`, and `next`. Common examples:
- `express.json()` - Parse JSON body
- `express.static()` - Serve static files
- Custom middleware for logging, authentication, etc.

### 5. How do you parse JSON in Express?
**Answer:**
```javascript
// Middleware to parse incoming JSON
app.use(express.json());

// Now access JSON data from request body
app.post('/books', (req, res) => {
    const { title, author } = req.body;
});
```

### 6. What status codes do you use for CRUD?
**Answer:**
- **CREATE (POST)** - 201 Created
- **READ (GET)** - 200 OK
- **UPDATE (PUT)** - 200 OK
- **DELETE (DELETE)** - 200 OK
- **Error** - 400 Bad Request, 404 Not Found, 500 Server Error

### 7. How would you handle errors in Express?
**Answer:**
```javascript
// Try-catch blocks
try {
    // code
} catch (error) {
    res.status(500).json({
        success: false,
        message: 'Error occurred',
        error: error.message
    });
}

// Global error middleware
app.use((err, req, res, next) => {
    res.status(500).json({
        success: false,
        message: 'Server error'
    });
});
```

### 8. What is CORS?
**Answer:** CORS (Cross-Origin Resource Sharing) allows requests from different origins. Enable with:
```javascript
const cors = require('cors');
app.use(cors());
```

### 9. Explain request and response objects in Express.
**Answer:**
- **req** - Incoming request data
  - `req.body` - Request body
  - `req.params` - URL parameters
  - `req.query` - Query string parameters
  - `req.method` - HTTP method
  - `req.path` - URL path

- **res** - Send response back
  - `res.status(code)` - Set HTTP status
  - `res.json(data)` - Send JSON response
  - `res.send(data)` - Send text/HTML
  - `res.redirect(url)` - Redirect to URL

### 10. How do you test API endpoints?
**Answer:** Use Postman or curl:
```bash
# Postman: Import requests in GUI
# curl: Run in terminal
curl -X GET http://localhost:3000/books
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Book","author":"Author"}'
```

---

## 🚀 Deployment Options

### Deploy to Heroku (Free)

1. **Install Heroku CLI** - https://devcenter.heroku.com/articles/heroku-cli

2. **Login to Heroku:**
   ```bash
   heroku login
   ```

3. **Create a Procfile** in project root:
   ```
   web: node server.js
   ```

4. **Deploy:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   heroku create
   git push heroku main
   ```

5. **Test your deployed API:**
   ```bash
   curl https://your-app-name.herokuapp.com/books
   ```

---

## 📝 Git Submission Steps

1. **Initialize Git repository:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Book REST API"
   ```

2. **Create GitHub repository** - https://github.com/new

3. **Push to GitHub:**
   ```bash
   git remote add origin https://github.com/your-username/book-api.git
   git branch -M main
   git push -u origin main
   ```

4. **Add project files to repository:**
   - `server.js` - Main API code
   - `package.json` - Dependencies
   - `README.md` - Documentation
   - `POSTMAN_TESTING.js` - Testing guide
   - `.gitignore` - Ignore node_modules

5. **Copy GitHub URL and submit** in the internship platform

---

## 🔧 Customization

### Change Port Number

In `server.js`, modify:
```javascript
const PORT = process.env.PORT || 3000; // Change 3000 to your port
```

### Add More Fields to Book

In `server.js`, update the book structure:
```javascript
let books = [
    { 
        id: 1, 
        title: 'The Great Gatsby', 
        author: 'F. Scott Fitzgerald',
        year: 1925,  // Add new field
        genre: 'Fiction'  // Add new field
    }
];
```

### Enable CORS

Install CORS:
```bash
npm install cors
```

Add to `server.js`:
```javascript
const cors = require('cors');
app.use(cors());
```

---

## 📚 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [Node.js API Documentation](https://nodejs.org/docs/)
- [MDN - HTTP Methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods)
- [RESTful API Best Practices](https://restfulapi.net/)
- [Postman Learning Center](https://learning.postman.com/)

---

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Port 3000 already in use | Use different port or kill existing process |
| Module not found error | Run `npm install express` |
| Cannot POST error | Check request method and content-type header |
| Empty response body | Check if JSON parsing middleware is loaded |
| 404 Not Found | Verify the correct URL and method |

---

## ✅ Testing Checklist

- [ ] Server starts without errors
- [ ] GET /books returns all books
- [ ] GET /books/1 returns single book
- [ ] POST /books creates new book
- [ ] PUT /books/1 updates book
- [ ] DELETE /books/1 removes book
- [ ] Invalid ID returns 404
- [ ] Missing fields in POST returns 400
- [ ] API responds with consistent JSON format
- [ ] All endpoints tested in Postman

---

## 📄 License

This project is created as part of the ElevateLabs Web Development Internship program by the Ministry of MSME, Government of India.

---

## ✅ Project Completion

**Status:** Complete and Production-Ready  
**Last Updated:** November 17, 2025  
**Version:** 1.0

All requirements from Task 3 have been fulfilled:
- ✅ REST API created with Express
- ✅ All CRUD operations implemented
- ✅ In-memory data storage
- ✅ Proper HTTP methods (GET, POST, PUT, DELETE)
- ✅ JSON parsing and response formatting
- ✅ Error handling with proper status codes
- ✅ Middleware implementation
- ✅ Testable with Postman
- ✅ All interview questions covered

---

**Happy Coding! 🚀**
// ========================================
// POSTMAN TESTING GUIDE
// ========================================

// This file contains curl commands for testing the Book API
// You can copy these commands and run them in your terminal
// Or use Postman GUI (more beginner-friendly)

// ========================================
// 1. HEALTH CHECK
// ========================================

// Request: GET http://localhost:3000/

/*
curl --location http://localhost:3000/
*/

// Expected Response:
/*
{
  "success": true,
  "message": "Book API is running",
  "version": "1.0.0"
}
*/

// ========================================
// 2. GET ALL BOOKS
// ========================================

// Request: GET http://localhost:3000/books

/*
curl --location http://localhost:3000/books
*/

// Expected Response:
/*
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
    },
    {
      "id": 3,
      "title": "To Kill a Mockingbird",
      "author": "Harper Lee"
    }
  ],
  "count": 3
}
*/

// ========================================
// 3. GET SINGLE BOOK BY ID
// ========================================

// Request: GET http://localhost:3000/books/1

/*
curl --location http://localhost:3000/books/1
*/

// Expected Response:
/*
{
  "success": true,
  "message": "Book retrieved successfully",
  "data": {
    "id": 1,
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald"
  }
}
*/

// ========================================
// 4. CREATE A NEW BOOK
// ========================================

// Request: POST http://localhost:3000/books
// Content-Type: application/json

/*
curl --location --request POST http://localhost:3000/books \
  --header "Content-Type: application/json" \
  --data '{
    "title": "The Catcher in the Rye",
    "author": "J.D. Salinger"
  }'
*/

// Expected Response:
/*
{
  "success": true,
  "message": "Book created successfully",
  "data": {
    "id": 4,
    "title": "The Catcher in the Rye",
    "author": "J.D. Salinger"
  }
}
*/

// ========================================
// 5. UPDATE A BOOK
// ========================================

// Request: PUT http://localhost:3000/books/1
// Content-Type: application/json

/*
curl --location --request PUT http://localhost:3000/books/1 \
  --header "Content-Type: application/json" \
  --data '{
    "title": "The Great Gatsby (Updated)",
    "author": "F. Scott Fitzgerald"
  }'
*/

// Expected Response:
/*
{
  "success": true,
  "message": "Book updated successfully",
  "data": {
    "id": 1,
    "title": "The Great Gatsby (Updated)",
    "author": "F. Scott Fitzgerald"
  }
}
*/

// ========================================
// 6. DELETE A BOOK
// ========================================

// Request: DELETE http://localhost:3000/books/1

/*
curl --location --request DELETE http://localhost:3000/books/1
*/

// Expected Response:
/*
{
  "success": true,
  "message": "Book deleted successfully",
  "data": {
    "id": 1,
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald"
  }
}
*/

// ========================================
// ERROR RESPONSES
// ========================================

// 400 Bad Request - Missing required fields:
/*
{
  "success": false,
  "message": "Title and author are required fields"
}
*/

// 404 Not Found - Book ID doesn't exist:
/*
{
  "success": false,
  "message": "Book with ID 999 not found"
}
*/

// 500 Server Error - Internal error:
/*
{
  "success": false,
  "message": "Error retrieving books",
  "error": "error message"
}
*/

// ========================================
// POSTMAN STEPS (BEGINNER FRIENDLY)
// ========================================

/*
1. Download and install Postman from https://www.postman.com/downloads/

2. Open Postman and create a new request

3. Test GET /books:
   - Set method to GET
   - Enter URL: http://localhost:3000/books
   - Click Send
   
4. Test POST /books:
   - Set method to POST
   - Enter URL: http://localhost:3000/books
   - Click on Body tab
   - Select "raw" and "JSON"
   - Enter JSON:
     {
       "title": "New Book",
       "author": "Author Name"
     }
   - Click Send

5. Test PUT /books/:id:
   - Set method to PUT
   - Enter URL: http://localhost:3000/books/1
   - Click on Body tab
   - Select "raw" and "JSON"
   - Enter JSON with fields to update
   - Click Send

6. Test DELETE /books/:id:
   - Set method to DELETE
   - Enter URL: http://localhost:3000/books/1
   - Click Send

7. Save requests in Postman collections for reuse
*/

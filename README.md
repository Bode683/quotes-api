# Quote Voting API

A simple REST API for managing quotes with voting functionality. Perfect for learning API design, testing with Postman, or adding to your blog.

## Features

- ✅ List all quotes (sorted by votes)
- ✅ Get a single quote
- ✅ Create new quotes
- ✅ Upvote/downvote quotes
- ✅ Delete quotes
- ✅ In-memory data storage (no database setup needed)

## Setup

```bash
npm install
npm start
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Get All Quotes
```
GET /quotes
```
Returns quotes sorted by votes (highest first).

**Response:**
```json
[
  {
    "id": 1,
    "text": "The only way to do great work is to love what you do.",
    "author": "Steve Jobs",
    "votes": 5
  }
]
```

### Get Single Quote
```
GET /quotes/:id
```
Returns a specific quote by ID.

### Create Quote
```
POST /quotes
Content-Type: application/json

{
  "text": "Your quote here",
  "author": "Author Name"
}
```

**Response (201 Created):**
```json
{
  "id": 4,
  "text": "Your quote here",
  "author": "Author Name",
  "votes": 0
}
```

### Upvote Quote
```
POST /quotes/:id/upvote
```
Increases the vote count by 1.

**Response:**
```json
{
  "id": 1,
  "text": "The only way to do great work is to love what you do.",
  "author": "Steve Jobs",
  "votes": 6
}
```

### Downvote Quote
```
POST /quotes/:id/downvote
```
Decreases the vote count by 1.

### Delete Quote
```
DELETE /quotes/:id
```
Removes a quote from the system.

## Testing with Postman

1. Start the server: `npm start`
2. Open Postman
3. Import the requests from the examples above
4. Test each endpoint

## Development

For auto-reload during development:
```bash
npm run dev
```

## Project Structure

```
.
├── server.js      # Main Express server with all endpoints
├── package.json   # Dependencies and scripts
└── README.md      # This file
```

## Future Enhancements

- Add persistent storage (SQLite, PostgreSQL)
- Add user authentication
- Add vote limits per user
- Add quote categories/tags
- Add pagination for quote listing

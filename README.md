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

## Postman Collection

This repo includes a git-native Postman collection under `postman/`. Each request is a standalone YAML file — diffs are human-readable and code-reviewable like any source file.

```
.postman/
└── resources.yaml                        # Maps local files to Postman Cloud IDs
postman/
├── collections/
│   └── Quote Voting API/
│       ├── .resources/definition.yaml    # Collection metadata
│       ├── Get All Quotes.request.yaml
│       ├── Get Single Quote.request.yaml
│       ├── Create Quote.request.yaml
│       ├── Upvote Quote.request.yaml
│       ├── Downvote Quote.request.yaml
│       └── Delete Quote.request.yaml
└── environments/
    ├── development.yaml                  # base_url: http://localhost:3000
    └── staging.yaml                      # base_url: (fill in your staging URL)
```

### Using the collection

1. Install the [Postman CLI](https://learning.postman.com/docs/postman-cli/postman-cli-installation/)
2. Log in: `postman login`
3. Push to Postman Cloud: `postman workspace push -y`

To run the collection locally against the dev environment:

```bash
npm start  # in another terminal
postman collection run postman/collections/"Quote Voting API" --environment postman/environments/development.yaml
```

## Development

For auto-reload during development:
```bash
npm run dev
```

## Project Structure

```
.
├── server.js          # Main Express server with all endpoints
├── package.json       # Dependencies and scripts
├── .gitignore
├── .postman/
│   └── resources.yaml # Postman Cloud workspace/collection/env IDs
├── postman/
│   ├── collections/   # Git-native Postman requests (one file per request)
│   └── environments/  # Environment variable files
└── README.md
```

## Future Enhancements

- Add persistent storage (SQLite, PostgreSQL)
- Add user authentication
- Add vote limits per user
- Add quote categories/tags
- Add pagination for quote listing

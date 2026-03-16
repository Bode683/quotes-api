import express from 'express';

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// In-memory data store
let quotes = [
  { id: 1, text: "The only way to do great work is to love what you do.", author: "Steve Jobs", votes: 5 },
  { id: 2, text: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs", votes: 3 },
  { id: 3, text: "Life is what happens when you're busy making other plans.", author: "John Lennon", votes: 7 }
];

let nextId = 4;

// GET /quotes - List all quotes
app.get('/quotes', (req, res) => {
  const sorted = quotes.sort((a, b) => b.votes - a.votes);
  res.json(sorted);
});

// GET /quotes/:id - Get a single quote
app.get('/quotes/:id', (req, res) => {
  const quote = quotes.find(q => q.id === parseInt(req.params.id));
  if (!quote) {
    return res.status(404).json({ error: 'Quote not found' });
  }
  res.json(quote);
});

// POST /quotes - Create a new quote
app.post('/quotes', (req, res) => {
  const { text, author } = req.body;

  if (!text || !author) {
    return res.status(400).json({ error: 'Both text and author are required' });
  }

  const newQuote = {
    id: nextId++,
    text,
    author,
    votes: 0
  };

  quotes.push(newQuote);
  res.status(201).json(newQuote);
});

// POST /quotes/:id/upvote - Increase votes
app.post('/quotes/:id/upvote', (req, res) => {
  const quote = quotes.find(q => q.id === parseInt(req.params.id));

  if (!quote) {
    return res.status(404).json({ error: 'Quote not found' });
  }

  quote.votes++;
  res.json(quote);
});

// POST /quotes/:id/downvote - Decrease votes
app.post('/quotes/:id/downvote', (req, res) => {
  const quote = quotes.find(q => q.id === parseInt(req.params.id));

  if (!quote) {
    return res.status(404).json({ error: 'Quote not found' });
  }

  quote.votes--;
  res.json(quote);
});

// DELETE /quotes/:id - Delete a quote
app.delete('/quotes/:id', (req, res) => {
  const index = quotes.findIndex(q => q.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: 'Quote not found' });
  }

  const deletedQuote = quotes.splice(index, 1);
  res.json(deletedQuote[0]);
});

// Start server
app.listen(PORT, () => {
  console.log(`Quote Voting API running at http://localhost:${PORT}`);
});

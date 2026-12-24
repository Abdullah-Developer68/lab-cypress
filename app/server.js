const express = require('express');

const app = express();
app.use(express.json());
app.use(express.static(__dirname + '/public'));

let nextId = 4;
let books = [
  { id: 1, title: 'Clean Code', author: 'Robert Martin' },
  { id: 2, title: 'Refactoring', author: 'Martin Fowler' },
  { id: 3, title: 'Software Testing', author: 'Ron Patton' },
];

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'admin123') {
    return res.json({ message: 'Login successful' });
  }
  res.status(401).json({ error: 'Invalid username or password' });
});

app.get('/api/books', (req, res) => {
  const search = (req.query.search || '').toLowerCase();
  res.json(books.filter((b) => b.title.toLowerCase().includes(search)));
});

app.get('/api/books/:id', (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json(book);
});

app.post('/api/books', (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: 'Title and author are required' });
  }
  const book = { id: nextId++, title, author };
  books.push(book);
  res.status(201).json(book);
});

app.put('/api/books/:id', (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found' });
  book.title = req.body.title;
  book.author = req.body.author;
  res.json(book);
});

app.delete('/api/books/:id', (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found' });
  books = books.filter((b) => b !== book);
  res.json({ message: 'Book deleted' });
});

app.listen(3000, () => console.log('App running at http://localhost:3000'));

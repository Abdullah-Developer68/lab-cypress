const get = (id) => document.getElementById(id);
const showMessage = (text) => { get('message').textContent = text; };

function post(url, data) {
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

function setLoggedIn(loggedIn) {
  get('login-form').hidden = loggedIn;
  get('logout-btn').hidden = !loggedIn;
}

function addToCart(title) {
  get('cart-count').textContent = Number(get('cart-count').textContent) + 1;
  showMessage(title + ' added to cart');
}

async function loadBooks() {
  get('books').innerHTML = '';
  get('loading').hidden = false;
  const res = await fetch('/api/books?search=' + encodeURIComponent(get('search').value));
  get('loading').hidden = true;

  if (res.status === 401) return showMessage('Please log in to view books');
  if (!res.ok) return showMessage('Something went wrong');

  const books = await res.json();
  if (books.length === 0) return showMessage('No records found');

  books.forEach((book) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    item.textContent = book.title + ' by ' + book.author + ' ';
    button.textContent = 'Add to cart';
    button.onclick = () => addToCart(book.title);
    item.append(button);
    get('books').append(item);
  });
}

get('login-form').onsubmit = async (e) => {
  e.preventDefault();
  const res = await post('/api/login', {
    username: get('username').value,
    password: get('password').value,
  });
  const data = await res.json();
  if (res.ok) setLoggedIn(true);
  showMessage(res.ok ? data.message : data.error);
};

get('logout-btn').onclick = () => {
  setLoggedIn(false);
  showMessage('Logged out');
};

get('search-form').onsubmit = (e) => {
  e.preventDefault();
  showMessage('');
  loadBooks();
};

get('book-form').onsubmit = async (e) => {
  e.preventDefault();
  const res = await post('/api/books', {
    title: get('title').value,
    author: get('author').value,
  });
  const data = await res.json();
  showMessage(res.ok ? 'Book added' : data.error);
  if (res.ok) loadBooks();
};

loadBooks();

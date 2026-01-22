const quotes = [
  {quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt"},
  {quote: "Do what you can with what you have, wherever you are.", author: "Theodore Roosevelt"},
  {quote: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis"}
];

const quoteText = document.getElementById('quote');
const quoteAuthor = document.getElementById('author');
const newQuoteBtn = document.getElementById('newQuote');
const shareBtn = document.getElementById('shareQuote');
const saveBtn = document.getElementById('saveQuote');
const favoritesList = document.getElementById('favoritesList');

let currentQuote = {};

function showRandomQuote() {
  currentQuote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteText.textContent = `"${currentQuote.quote}"`;
  quoteAuthor.textContent = `- ${currentQuote.author}`;
}

// Share quote (copy to clipboard)
shareBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(`${currentQuote.quote} - ${currentQuote.author}`);
  alert("Quote copied! You can now share it.");
});

// Save favorite quote
saveBtn.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = `"${currentQuote.quote}" - ${currentQuote.author}`;
  favoritesList.appendChild(li);
});

newQuoteBtn.addEventListener('click', showRandomQuote);

// Show quote on page load
showRandomQuote();

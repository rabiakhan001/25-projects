const quotes = [
  { quote: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { quote: "Don't let yesterday take up too much of today.", author: "Will Rogers" },
  { quote: "It's not whether you get knocked down, it's whether you get up.", author: "Vince Lombardi" },
  { quote: "If you are working on something exciting, it will keep you motivated.", author: "Anonymous" },
  { quote: "Success is not in what you have, but who you are.", author: "Bo Bennett" },
  { quote: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },
  { quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { quote: "Do something today that your future self will thank you for.", author: "Sean Patrick Flanery" }
];

const quoteText = document.getElementById("quote");
const quoteAuthor = document.getElementById("author");
const generateBtn = document.getElementById("generateBtn");

generateBtn.addEventListener("click", () => {
  let randomIndex = Math.floor(Math.random() * quotes.length);
  let randomQuote = quotes[randomIndex];
  quoteText.textContent = `"${randomQuote.quote}"`;
  quoteAuthor.textContent = `- ${randomQuote.author}`;
});
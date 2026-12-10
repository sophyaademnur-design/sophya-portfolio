// Keep the quotes in an array so it is easy to add more later.
const quotes = [
  "You are capable of learning wonderful things.",
  "Small steps every day can lead to big achievements.",
  "Mistakes are proof that you are trying and growing.",
  "Believe in your ability to figure things out.",
  "Your future is built by what you practice today.",
  "You do not have to be perfect to make progress.",
  "Keep going. Your hard work is adding up."
];

const quoteEl = document.getElementById("quote");
const quoteNumberEl = document.getElementById("quote-number");
const newQuoteButton = document.getElementById("new-quote");
let previousQuoteIndex = 0;

function showRandomQuote() {
  let quoteIndex = Math.floor(Math.random() * quotes.length);

  // Avoid showing the same quote twice in a row when there is a choice.
  if (quotes.length > 1 && quoteIndex === previousQuoteIndex) {
    quoteIndex = (quoteIndex + 1) % quotes.length;
  }

  previousQuoteIndex = quoteIndex;
  quoteEl.textContent = quotes[quoteIndex];
  quoteNumberEl.textContent = "Quote " + (quoteIndex + 1) + " of " + quotes.length;
}

newQuoteButton.addEventListener("click", showRandomQuote);

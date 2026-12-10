/* ==========================================================================
   PROJECT 3: SIMPLE CALCULATOR - JAVASCRIPT
   Beginner-friendly state variables (no eval needed!)
   ========================================================================== */

let currentInput = "0";
let firstNumber = null;
let selectedOperator = null;
let waitingForSecondNumber = false;

const displayEl = document.getElementById("display");
const expressionEl = document.getElementById("expression");

// Update the calculator screen
function updateScreen() {
  displayEl.textContent = currentInput;

  if (firstNumber !== null && selectedOperator !== null) {
    const symbolMap = { "+": "+", "-": "−", "*": "×", "/": "÷" };
    expressionEl.textContent = firstNumber + " " + symbolMap[selectedOperator];
  } else {
    expressionEl.textContent = "";
  }
}

// Handle number and decimal point clicks
function handleNumber(num) {
  // Prevent typing two decimal points in one number
  if (num === "." && currentInput.includes(".")) {
    return;
  }

  if (waitingForSecondNumber) {
    currentInput = num === "." ? "0." : num;
    waitingForSecondNumber = false;
  } else if (currentInput === "0" && num !== ".") {
    currentInput = num;
  } else if (currentInput === "Error") {
    currentInput = num === "." ? "0." : num;
  } else {
    currentInput = currentInput + num;
  }

  updateScreen();
}

// Perform the math calculation
function calculateResult(a, b, operator) {
  if (operator === "+") return a + b;
  if (operator === "-") return a - b;
  if (operator === "*") return a * b;
  if (operator === "/") {
    if (b === 0) return "Error"; // Cannot divide by zero
    return a / b;
  }
  return b;
}

// Handle +, -, *, / operator clicks
function handleOperator(nextOperator) {
  const inputValue = parseFloat(currentInput);
  if (isNaN(inputValue)) {
    return;
  }

  // If we already have a first number and operator, calculate the pair first
  if (firstNumber !== null && selectedOperator !== null && !waitingForSecondNumber) {
    const result = calculateResult(firstNumber, inputValue, selectedOperator);
    if (result === "Error") {
      currentInput = "Error";
      firstNumber = null;
      selectedOperator = null;
      waitingForSecondNumber = false;
      updateScreen();
      return;
    }
    firstNumber = Number(result.toFixed(8));
    currentInput = String(firstNumber);
  } else {
    firstNumber = inputValue;
  }

  selectedOperator = nextOperator;
  waitingForSecondNumber = true;
  updateScreen();
}

// Handle "=" click
function handleEquals() {
  if (firstNumber === null || selectedOperator === null || waitingForSecondNumber) {
    return;
  }

  const secondNumber = parseFloat(currentInput);
  const result = calculateResult(firstNumber, secondNumber, selectedOperator);

  if (result === "Error") {
    currentInput = "Error";
  } else {
    // Round tiny floating-point noise (e.g. 0.1 + 0.2)
    currentInput = String(Number(result.toFixed(8)));
  }

  firstNumber = null;
  selectedOperator = null;
  waitingForSecondNumber = false;
  updateScreen();
}

// Handle "C" (Clear) click
function handleClear() {
  currentInput = "0";
  firstNumber = null;
  selectedOperator = null;
  waitingForSecondNumber = false;
  updateScreen();
}

// Handle Backspace click
function handleBackspace() {
  if (waitingForSecondNumber || currentInput === "Error") {
    return;
  }
  if (currentInput.length <= 1) {
    currentInput = "0";
  } else {
    currentInput = currentInput.slice(0, -1);
  }
  updateScreen();
}

// Attach click events to all keypad buttons
document.querySelectorAll("[data-number]").forEach(function (button) {
  button.addEventListener("click", function () {
    handleNumber(button.getAttribute("data-number"));
  });
});

document.querySelectorAll("[data-operator]").forEach(function (button) {
  button.addEventListener("click", function () {
    handleOperator(button.getAttribute("data-operator"));
  });
});

document.querySelector('[data-action="equals"]').addEventListener("click", handleEquals);
document.querySelector('[data-action="clear"]').addEventListener("click", handleClear);
document.querySelector('[data-action="backspace"]').addEventListener("click", handleBackspace);

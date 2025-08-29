// ------------------------------------
// 📚 Part 2: Functions, Scope, Returns
// ------------------------------------

// Global variable
let globalMultiplier = 2;

// Function with parameter + return value
function square(num) {
  // local scope
  let result = num * num;
  return result * globalMultiplier; // shows use of global + local
}

// Function to show result in DOM
function showSquare(value) {
  let answer = square(value); // reuse square()
  document.getElementById("squareResult").textContent = 
    `The square (x global multiplier) of ${value} is ${answer}`;
}

// ------------------------------------
// 🎨 Part 3: JS triggers CSS animation
// ------------------------------------

// Animate a box on button click
const animateBtn = document.getElementById("animateBtn");
const animateBox = document.getElementById("animateBox");

animateBtn.addEventListener("click", () => {
  animateBox.classList.add("animate");

  // remove class after animation to allow repeat
  setTimeout(() => {
    animateBox.classList.remove("animate");
  }, 1000);
});

// Modal open/close
const modal = document.getElementById("modal");
const modalBtn = document.getElementById("modalBtn");
const closeModal = document.getElementById("closeModal");

modalBtn.addEventListener("click", () => {
  modal.style.display = "flex"; // show modal
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none"; // hide modal
});

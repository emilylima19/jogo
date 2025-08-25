const words = ["GATO", "MAO", "LETRA"];
const gridLetters = [
  ['G','A','T','O','X','X','X','X','X','X'],
  ['X','M','A','O','X','X','X','X','X','X'],
  ['L','E','T','R','A','X','X','X','X','X'],
  ['X','X','X','X','X','X','X','X','X','X'],
  ['X','X','X','X','X','X','X','X','X','X'],
  ['X','X','X','X','X','X','X','X','X','X'],
  ['X','X','X','X','X','X','X','X','X','X'],
  ['X','X','X','X','X','X','X','X','X','X'],
  ['X','X','X','X','X','X','X','X','X','X'],
  ['X','X','X','X','X','X','X','X','X','X'],
];
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const gridEl = document.getElementById("grid");
const wordListEl = document.getElementById("words");
const messageEl = document.getElementById("message");
const restartBtn = document.getElementById("restartBtn");

let selectedCells = [];
let foundWords = new Set();

restartBtn.addEventListener("click", resetGame);

function resetGame() {
  selectedCells = [];
  foundWords.clear();
  messageEl.textContent = "";
  restartBtn.style.display = "none";
  removeCongrats();
  createWordList();
  createGrid();
}

function getRandomLetter() {
  return alphabet.charAt(Math.floor(Math.random() * alphabet.length));
}

function createWordList() {
  wordListEl.innerHTML = "";
  words.forEach(word => {
    const li = document.createElement("li");
    li.textContent = word;
    li.dataset.word = word;
    li.classList.remove("found");
    wordListEl.appendChild(li);
  });
}

function createGrid() {
  gridEl.innerHTML = "";
  for (let r = 0; r < gridLetters.length; r++) {
    for (let c = 0; c < gridLetters[r].length; c++) {
      const letter = gridLetters[r][c] === "X" ? getRandomLetter() : gridLetters[r][c];
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.textContent = letter;
      cell.dataset.row = r;
      cell.dataset.col = c;

      cell.addEventListener("click", () => toggleCellSelection(cell));
      gridEl.appendChild(cell);
    }
  }
}

function toggleCellSelection(cell) {
  if (cell.classList.contains("found")) return;


  if (selectedCells.includes(cell)) {
    cell.classList.remove("selected");
    selectedCells = selectedCells.filter(c => c !== cell);
  } else {
    selectedCells.push(cell);
    cell.classList.add("selected");
  }

  checkSelectedWord();
}

function checkSelectedWord() {
  const w = selectedCells.map(c => c.textContent).join("");
  const rw = w.split("").reverse().join("");

  for (const word of words) {
    if (!foundWords.has(word) && (w === word || rw === word)) {
      markWordFound(word);
      selectedCells.forEach(c => {
        c.classList.remove("selected");
        c.classList.add("found");
      });
      foundWords.add(word);
      celebrate(word);
      selectedCells = [];
      checkAllFound();
      return;
      
    }
  }

  if (w.length > Math.max(...words.map(w => w.length))) {
    showMessage("Palavra não encontrada, tente novamente!");
    selectedCells.forEach(c => c.classList.remove("selected"));
    selectedCells = [];
  }
}

function markWordFound(word) {
  const li = wordListEl.querySelector(`li[data-word="${word}"]`);
  if (li) li.classList.add("found");
}

function celebrate(word) {
  showMessage(`🎉 Você encontrou: ${word}!`);
}

function showMessage(msg) {
  messageEl.textContent = msg;
  setTimeout(() => {
    if (messageEl.textContent === msg) messageEl.textContent = "";
  }, 2000);
}

function checkAllFound() {
  if (foundWords.size === words.length) {
    showCongrats();
    restartBtn.style.display = "inline-block";
  }
}

function showCongrats() {
  if (!document.getElementById("congrats")) {
    const d = document.createElement("div");
    d.id = "congrats";
    d.textContent = "🎉 Parabéns! Você encontrou todas as palavras! 🎉";
    document.body.appendChild(d);
  }
}

function removeCongrats() {
  const el = document.getElementById("congrats");
  if (el) el.remove();
}

// Inicialização
resetGame();

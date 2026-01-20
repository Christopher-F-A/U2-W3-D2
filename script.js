const nameInput = document.getElementById("nameInput");
const savedNameDiv = document.getElementById("savedName");
const saveBtn = document.getElementById("saveBtn");
const removeBtn = document.getElementById("removeBtn");

function displaySavedName() {
  const savedName = localStorage.getItem("username");

  if (savedName) {
    savedNameDiv.textContent = `Nome salvato: ${savedName}`;
    savedNameDiv.classList.remove("d-none");
  } else {
    savedNameDiv.classList.add("d-none");
  }
}

saveBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();

  if (name) {
    localStorage.setItem("username", name);
    displaySavedName();
    nameInput.value = "";
  }
});

removeBtn.addEventListener("click", () => {
  localStorage.removeItem("username");
  displaySavedName();
});

// Mostra il nome salvato al caricamento
displaySavedName();

const counterElement = document.getElementById("counter");

let seconds = sessionStorage.getItem("seconds");

if (seconds === null) {
  seconds = 0;
  sessionStorage.setItem("seconds", seconds);
} else {
  seconds = Number(seconds);
}

// Mostra subito il valore salvato
counterElement.textContent = seconds;

// Incrementa ogni secondo
setInterval(() => {
  seconds++;
  sessionStorage.setItem("seconds", seconds);
  counterElement.textContent = seconds;
}, 1000);

const editor = document.getElementById("editor");
const nightModeBtn = document.getElementById("nightMode");
const saveBtn = document.getElementById("saveBtn");
const savedList = document.getElementById("savedList");

// FUNCIONES DE FORMATO
function format(command) {
  document.execCommand(command, false, null);
  editor.focus(); // 🔥 vuelve a enfocar el editor
}

function setColor(color) {
  document.execCommand("foreColor", false, color);
  editor.focus();
}

function setFontSize(size) {
  document.execCommand("fontSize", false, size);
  editor.focus();
}

function highlight() {
  document.execCommand("backColor", false, "yellow");
  editor.focus();
}

// MODO NOCHE
nightModeBtn.addEventListener("click", () => {
  editor.classList.toggle("night");
});

// GUARDAR ESCRITO
saveBtn.addEventListener("click", () => {
  const text = editor.innerHTML.trim();
  if (!text) return alert("No hay nada para guardar.");

  const name = prompt("Poné un nombre para tu escrito:");
  if (!name) return;

  const li = document.createElement("li");
  li.innerHTML = `<strong>${name}:</strong> <span>${text}</span>`;
  savedList.appendChild(li);

  editor.innerHTML = "";
});

// OPCIONAL: placeholder cuando está vacío
editor.addEventListener("input", () => {
  if (editor.textContent.trim() === "") {
    editor.dataset.placeholderVisible = "true";
  } else {
    editor.dataset.placeholderVisible = "false";
  }
});

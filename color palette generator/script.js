const palette = document.getElementById("palette");

generatePalette(); // auto load colors

function generatePalette() {
  palette.innerHTML = "";

  for (let i = 0; i < 5; i++) {
    const color = randomColor();

    const col = document.createElement("div");
    col.className = "col-md-2 col-sm-4 col-6";

    col.innerHTML = `
      <div class="color-card" style="background:${color}" onclick="copyColor('${color}')">
        <div class="hex-code">${color}</div>
      </div>
      <div class="copy-text">Click to copy</div>
    `;

    palette.appendChild(col);
  }
}

function randomColor() {
  return "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
}

function copyColor(color) {
  navigator.clipboard.writeText(color);
  alert(`Copied ${color}`);
}
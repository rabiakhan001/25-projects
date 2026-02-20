const canvas = document.getElementById("patternCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 800;
canvas.height = 500;

const patternType = document.getElementById("patternType");
const colorPicker = document.getElementById("colorPicker");
const sizeInput = document.getElementById("sizeInput");
const generateBtn = document.getElementById("generateBtn");
const saveBtn = document.getElementById("saveBtn");

// Function to generate patterns
function generatePattern() {
  const type = patternType.value;
  const color = colorPicker.value;
  const size = parseInt(sizeInput.value);

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = color;
  ctx.strokeStyle = color;

  if (type === "grid") {
    for (let x = 0; x < canvas.width; x += size) {
      for (let y = 0; y < canvas.height; y += size) {
        ctx.strokeRect(x, y, size, size);
      }
    }
  } else if (type === "dots") {
    for (let x = size / 2; x < canvas.width; x += size) {
      for (let y = size / 2; y < canvas.height; y += size) {
        ctx.beginPath();
        ctx.arc(x, y, size / 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (type === "stripes") {
    for (let y = 0; y < canvas.height; y += size) {
      ctx.fillRect(0, y, canvas.width, size / 2);
    }
  }
}

// Event listeners
generateBtn.addEventListener("click", generatePattern);

saveBtn.addEventListener("click", () => {
  html2canvas(canvas).then(canvasEl => {
    const link = document.createElement("a");
    link.download = "pattern.png";
    link.href = canvasEl.toDataURL();
    link.click();
  });
});
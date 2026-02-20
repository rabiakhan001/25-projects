const canvas = document.getElementById("canvas");
const emojiButtons = document.querySelectorAll(".emoji-btn");
const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");
const bgColorPicker = document.getElementById("bgColor");


// Function to make emoji draggable, resizable, and rotatable
function makeInteractive(emoji) {
  let isDragging = false;
  let offsetX, offsetY;
  let scale = 1;
  let rotation = 0;

  emoji.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.offsetX;
    offsetY = e.offsetY;
    emoji.style.cursor = "grabbing";
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const rect = canvas.getBoundingClientRect();
    let x = e.clientX - rect.left - offsetX;
    let y = e.clientY - rect.top - offsetY;

    x = Math.max(0, Math.min(x, rect.width - emoji.offsetWidth));
    y = Math.max(0, Math.min(y, rect.height - emoji.offsetHeight));

    emoji.style.left = x + "px";
    emoji.style.top = y + "px";
  });

  document.addEventListener("mouseup", () => {
    isDragging = false;
    emoji.style.cursor = "grab";
  });


  // Right-click to rotate
  emoji.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    rotation += 15;
    emoji.style.transform = `scale(${scale}) rotate(${rotation}deg)`;
  });
}

// Add emoji to canvas
emojiButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const emoji = document.createElement("div");
    emoji.classList.add("emoji");
    emoji.innerText = btn.innerText;
    emoji.style.left = "50px";
    emoji.style.top = "50px";
    canvas.appendChild(emoji);

    makeInteractive(emoji);
  });
});

// Clear canvas
clearBtn.addEventListener("click", () => {
  canvas.innerHTML = "";
});

// Save canvas
saveBtn.addEventListener("click", () => {
  html2canvas(canvas).then(canvasEl => {
    const link = document.createElement("a");
    link.download = "emoji-art.png";
    link.href = canvasEl.toDataURL();
    link.click();
  });
});
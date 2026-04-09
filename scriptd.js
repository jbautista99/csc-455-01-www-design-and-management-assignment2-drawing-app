// Step 4: Select elements
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");
const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");

// Step 5: Set canvas size
canvas.width = 600;
canvas.height = 400;

// Step 6: Track drawing state
let isDrawing = false;

// Default drawing settings
ctx.strokeStyle = colorPicker.value;
ctx.lineWidth = brushSize.value;
ctx.lineCap = "round";

// Start drawing
canvas.addEventListener("mousedown", (e) => {
  isDrawing = true;
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
});

// Draw while mouse moves
canvas.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;

  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
});

// Stop drawing
canvas.addEventListener("mouseup", () => {
  isDrawing = false;
});

canvas.addEventListener("mouseleave", () => {
  isDrawing = false;
});

// Change color
colorPicker.addEventListener("change", (e) => {
  ctx.strokeStyle = e.target.value;
});

// Change brush size
brushSize.addEventListener("input", (e) => {
  ctx.lineWidth = e.target.value;
});

// Clear canvas
clearBtn.addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

// Save drawing as image
saveBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "my-drawing.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});
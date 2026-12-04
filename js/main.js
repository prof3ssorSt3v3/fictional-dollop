const log = console.log;
document.addEventListener('DOMContentLoaded', init);

function init() {
  addListeners();
}
function addListeners() {
  document.getElementById('imgFile').addEventListener('change', loadFromInput);
  document.getElementById('msg').addEventListener('change', addMessage);
}
function loadFromInput(ev) {
  log(ev.target.files);
  log(ev.target.files[0]);
  log(ev.target.value);
  if (ev.target.files.length == 0) return;
  loadInImg();
}
function loadOnCanvas(img) {
  const canvas = document.getElementById('c');
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  canvas.style.width = `${img.naturalWidth}px`;
  canvas.style.height = `${img.naturalHeight}px`;
  const context = canvas.getContext('2d');
  context.drawImage(img, 0, 0, img.width, img.height);
  context.save();
}
function loadInImg() {
  const file = document.getElementById('imgFile').files[0];
  const img = document.getElementById('image');
  const url = URL.createObjectURL(file);
  img.addEventListener('load', (ev) => {
    log('loaded');
    loadOnCanvas(ev.target);
  });
  img.addEventListener('error', (ev) => {
    console.warn('Failed to load image');
    console.warn(ev);
  });
  img.src = url;
}

function addMessage(ev) {
  const msg = ev.target.value;
  const canvas = document.getElementById('c');
  const context = canvas.getContext('2d');
  context.clearRect(0, 0, canvas.width, canvas.height);
  loadOnCanvas(document.getElementById('image'));

  context.font = '48px sans-serif';
  context.fillStyle = '#ffffff';
  context.strokeStyle = '#000000';
  context.strokeWidth = 3;
  const metrics = context.measureText(msg);
  context.fillText(msg, canvas.width / 2 - metrics.width / 2, 50);
  context.strokeText(msg, canvas.width / 2 - metrics.width / 2, 50);
}

// context.fillRect(100, 100, 300, 100);
// context.strokeRect(100, 100, 300, 100);
// context.clearRect(100, 100, 300, 100);
// context.drawImage(image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight)
// context.beginPath()
// context.closePath()
// context.moveTo(x, y)
// context.arcTo(x1, y1, x2, y2, radius)
// context.lineTo(x, y)
// context.fill()
// context.stroke()
// context.ellipse(x, y, radiusX, radiusY, rotation, startAngle, endAngle)
// context.createImageData(width, height)
// context.createImageData(imageData)
// context.getImageData(sx, sy, sw, sh)
// context.putImageData(imageData, dx, dy)
// context.save()
// context.restore()

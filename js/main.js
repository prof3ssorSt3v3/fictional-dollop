const log = console.log;
document.addEventListener('DOMContentLoaded', init);

function init() {
  addListeners();
}
function addListeners() {
  document.getElementById('imgFile').addEventListener('change', loadFromInput);
  document.getElementById('msg').addEventListener('change', addMessage);
  document.querySelector('nav').addEventListener('dblclick', addVideo);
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
  img.addEventListener(
    'dblclick',
    (ev) => {
      const canvas = document.getElementById('c');
      const context = canvas.getContext('2d');
      staticify(context, img.width, img.height, true);
    },
    { once: true },
  );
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

function addVideo() {
  let vid = document.createElement('video');
  vid.src = './media/anchorman-escalated.mp4';
  // vid.volume = 0.5;
  vid.muted = true;
  vid.crossOrigin = 'anonymous';
  const canvas = document.getElementById('c');
  const context = canvas.getContext('2d', { willReadFrequently: true });

  vid.addEventListener('loadedmetadata', () => {
    //adjust the canvas size once we know the size of the video
    canvas.width = vid.videoWidth;
    canvas.height = vid.videoHeight;
    canvas.style.width = `${vid.videoWidth}px`;
    canvas.style.height = `${vid.videoHeight}px`;
  });

  function render() {
    if (!vid.paused && !vid.ended) {
      context.drawImage(vid, 0, 0, canvas.width, canvas.height);
      //draw one frame at a time on the canvas.
      staticify(context, canvas.width, canvas.height);
      // vid.pause();
    }
    requestAnimationFrame(render); //microtask to maximize the number of calls to this function
  }
  //start the rendering of frames on the canavs once it starts to play
  vid.addEventListener('play', render); //take advantage of the current framerate and microtasks
  // vid.addEventListener('timeupdate', render); //much slower
  vid.play();
}

function staticify(context, w, h, forced = false) {
  const randy = Math.random();
  if (randy > 0.7 || forced) {
    //in 30% of the frames
    let imgData = context.getImageData(0, 0, w, h);
    log(imgData.data.length);
    //A Uint8ClampedArray in RGBA order
    for (let index = 0; index < imgData.data.length; index++) {
      const randypixel = Math.random();
      if (randypixel > 0.9) {
        //10% of the pixels for the selected frames
        let r = imgData.data[index];
        let g = imgData.data[index + 1];
        let b = imgData.data[index + 2];
        let a = imgData.data[index + 3];
        let avg = Math.floor((r + g + b) / 3);
        imgData.data[index] = avg;
        imgData.data[index + 1] = avg;
        imgData.data[index + 2] = avg;
      }
    }
    context.putImageData(imgData, 0, 0);
  }
}

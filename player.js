const audio = document.getElementById('audioEl');
const fileInput = document.getElementById('fileInput');
const trackName = document.getElementById('trackName');
const seekBar = document.getElementById('seekBar');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const btnPlay = document.getElementById('btnPlay');
const btnSkipBack = document.getElementById('btnSkipBack');
const btnSkipFwd = document.getElementById('btnSkipFwd');
const btnMute = document.getElementById('btnMute');
const volSlider = document.getElementById('volSlider');
const volValue = document.getElementById('volValue');

// Set initial volume
audio.volume = 0.8;

// Format seconds into m:ss string
function formatTime(secs) {
  if (!isFinite(secs)) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return m + ':' + String(s).padStart(2, '0');
}

// Load selected audio file
fileInput.addEventListener('change', function () {
  const file = this.files[0];
  if (!file) return;
  audio.src = URL.createObjectURL(file);
  audio.load();
  trackName.textContent = file.name;
});

// Set seek bar max and show total duration once metadata loads
audio.addEventListener('loadedmetadata', function () {
  seekBar.max = audio.duration;
  durationEl.textContent = formatTime(audio.duration);
});

// Play or pause on button click
btnPlay.addEventListener('click', function () {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
});

// Update button label when audio plays
audio.addEventListener('play', function () {
  btnPlay.textContent = '⏸ Pause';
});

// Update button label when audio pauses
audio.addEventListener('pause', function () {
  btnPlay.textContent = '▶ Play';
});

// Update current time display and seek bar as audio plays
audio.addEventListener('timeupdate', function () {
  currentTimeEl.textContent = formatTime(audio.currentTime);
  seekBar.value = audio.currentTime;
});

// Seek to position when user drags the seek bar
seekBar.addEventListener('input', function () {
  audio.currentTime = this.value;
});

// Skip back 10 seconds
btnSkipBack.addEventListener('click', function () {
  audio.currentTime = Math.max(0, audio.currentTime - 10);
});

// Skip forward 10 seconds
btnSkipFwd.addEventListener('click', function () {
  audio.currentTime = Math.min(audio.duration, audio.currentTime + 10);
});

// Toggle mute and unmute
btnMute.addEventListener('click', function () {
  audio.muted = !audio.muted;
  if (audio.muted) {
    btnMute.textContent = '🔇 Unmute';
    btnMute.classList.add('active');
  } else {
    btnMute.textContent = '🔊 Mute';
    btnMute.classList.remove('active');
  }
});

// Adjust volume from slider and clear mute if active
volSlider.addEventListener('input', function () {
  audio.volume = this.value / 100;
  audio.muted = false;
  btnMute.textContent = '🔊 Mute';
  btnMute.classList.remove('active');
  volValue.textContent = this.value + '%';
});
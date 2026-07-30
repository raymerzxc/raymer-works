const audio = document.getElementById('audio-player');
const trackListEl = document.getElementById('track-list');
const playBtn = document.getElementById('play-btn');
const nowPlaying = document.getElementById('now-playing');
const seekBar = document.getElementById('seek-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');

let tracks = [];
let currentIndex = 0;

async function loadTracks() {
  const res = await fetch('/api/tracks');
  tracks = await res.json();
  renderTrackList();
}

function renderTrackList() {
  trackListEl.innerHTML = '';
  tracks.forEach((track, i) => {
    const li = document.createElement('li');
    li.textContent = track.title;
    li.addEventListener('click', () => playTrack(i));
    trackListEl.appendChild(li);
  });
}

function playTrack(index) {
  currentIndex = index;
  const track = tracks[index];
  audio.src = track.src;
  audio.play();
  nowPlaying.textContent = track.title;
  playBtn.textContent = '⏸';
}

playBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = '⏸';
  } else {
    audio.pause();
    playBtn.textContent = '▶';
  }
});

document.getElementById('next-btn').addEventListener('click', () => {
  playTrack((currentIndex + 1) % tracks.length);
});

document.getElementById('prev-btn').addEventListener('click', () => {
  playTrack((currentIndex - 1 + tracks.length) % tracks.length);
});

// Seek bar + time updates
audio.addEventListener('timeupdate', () => {
  seekBar.value = (audio.currentTime / audio.duration) * 100 || 0;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

audio.addEventListener('loadedmetadata', () => {
  durationEl.textContent = formatTime(audio.duration);
});

seekBar.addEventListener('input', () => {
  audio.currentTime = (seekBar.value / 100) * audio.duration;
});

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

loadTracks();
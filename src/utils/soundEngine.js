/**
 * Lightweight audio controller for background moonlight music
 * and the synchronized 3D book-opening foley sound.
 */

let bgAudio = null;
let openAudio = null;

function ensureBgAudio() {
  if (!bgAudio && typeof Audio !== 'undefined') {
    bgAudio = new Audio('/audio/background-music.wav');
    bgAudio.loop = true;
    bgAudio.volume = 0.34;
    bgAudio.preload = 'auto';
  }
  return bgAudio;
}

function ensureOpenAudio() {
  if (!openAudio && typeof Audio !== 'undefined') {
    openAudio = new Audio('/audio/book-open.wav');
    openAudio.loop = false;
    openAudio.volume = 0.6;
    openAudio.preload = 'auto';
  }
  return openAudio;
}

export function playBookOpenSound(muted = false) {
  if (muted) return;
  const audio = ensureOpenAudio();
  if (!audio) return;
  try {
    audio.currentTime = 0;
    const p = audio.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch {
    // Ignore autoplay errors gracefully
  }
}

export function startBackgroundMusic() {
  const audio = ensureBgAudio();
  if (!audio) return Promise.resolve(false);
  try {
    const p = audio.play();
    if (p && typeof p.then === 'function') {
      return p.then(() => true).catch(() => false);
    }
    return Promise.resolve(true);
  } catch {
    return Promise.resolve(false);
  }
}

export function pauseBackgroundMusic() {
  if (!bgAudio) return;
  bgAudio.pause();
}

export function setMusicMuted(muted) {
  const bg = ensureBgAudio();
  const open = ensureOpenAudio();
  if (bg) bg.muted = muted;
  if (open) open.muted = muted;
  if (muted) {
    pauseBackgroundMusic();
  }
}

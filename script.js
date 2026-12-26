'use strict';

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.close-modal');
const btnsOpenModal = document.querySelectorAll('.show-modal');
const bgMusic = document.getElementById('bg-music');
const btnMusicToggle = document.querySelector('.music-toggle');

const updateMusicButton = function () {
  if (!bgMusic || !btnMusicToggle) return;
  if (bgMusic.paused) {
    btnMusicToggle.textContent = '▶ Reproducir música';
    btnMusicToggle.setAttribute('aria-label', 'Reproducir música');
  } else {
    btnMusicToggle.textContent = '⏸ Pausar música';
    btnMusicToggle.setAttribute('aria-label', 'Pausar música');
  }
};

const startMusic = function () {
  if (!bgMusic) return;
  const playPromise = bgMusic.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        if (btnMusicToggle) btnMusicToggle.classList.remove('hidden');
        updateMusicButton();
      })
      .catch(() => {
        updateMusicButton();
      });
  }
};

const openModal = function () {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
  startMusic();
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

for (let i = 0; i < btnsOpenModal.length; i++)
  btnsOpenModal[i].addEventListener('click', openModal);

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

if (btnMusicToggle && bgMusic) {
  btnMusicToggle.addEventListener('click', function () {
    if (bgMusic.paused) {
      bgMusic.play().then(updateMusicButton).catch(() => {});
    } else {
      bgMusic.pause();
      updateMusicButton();
    }
  });
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

// Intenta iniciar al abrir la página; si el navegador bloquea autoplay sin clic,
// se iniciará automáticamente al tocar "Ábreme".
window.addEventListener('DOMContentLoaded', startMusic);

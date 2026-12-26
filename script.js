'use strict';

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.close-modal');
const btnsOpenModal = document.querySelectorAll('.show-modal');

let embedController = null;
let pendingPlay = false;

window.onSpotifyIframeApiReady = (IFrameAPI) => {
  const element = document.getElementById('spotify-embed');
  if (!element) return;

  IFrameAPI.createController(
    element,
    {
      uri: 'spotify:track:5gcHIPUzf4WZwcgfJ7vHkq',
      width: '100%',
      height: '80',
    },
    (controller) => {
      embedController = controller;
      if (pendingPlay) {
        pendingPlay = false;
        try {
          embedController.play();
        } catch (_) {}
      }
    }
  );
};

const openModal = function () {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');

  if (embedController) {
    try {
      embedController.play();
    } catch (_) {}
  } else {
    pendingPlay = true;
  }
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

for (let i = 0; i < btnsOpenModal.length; i++)
  btnsOpenModal[i].addEventListener('click', openModal);

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

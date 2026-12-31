const form = document.querySelector('#unlock-form');
const input = document.querySelector('#nickname');
const message = document.querySelector('#form-message');
const visibility = document.querySelector('#visibility');
const unlock = document.querySelector('#unlock');
const welcome = document.querySelector('#welcome');
const welcomeName = document.querySelector('#welcome-name');
const welcomePanel = document.querySelector('#welcome-panel');
const welcomePanelText = document.querySelector('#welcome-panel-text');
const harbourActions = document.querySelectorAll('.harbour-action');

const allowedNames = new Set(['pookly', 'tintin']);

const welcomeViews = {
  together: 'Through every hard day, the shore felt steadier with you beside me.',
  hopes: 'For calmer days, braver dreams, and every milestone your hard work deserves.'
};

const hopesView = document.querySelector('#hopes-view');
const hopesClose = document.querySelector('#hopes-close');
const hopesScroll = hopesView.querySelector('.hopes-scroll');
const letterEnvelope = document.querySelector('#letter-envelope');
const letterRead = document.querySelector('#letter-read');

function openHopesLetter() {
  hopesView.classList.remove('is-closing');
  hopesView.setAttribute('aria-hidden', 'false');
  hopesView.classList.add('is-open');
  document.body.classList.add('hopes-open');
  hopesScroll.scrollTo({ top: 0, behavior: 'instant' });
  window.setTimeout(() => hopesClose.focus(), 500);
}

function closeHopesLetter() {
  hopesView.classList.remove('is-open');
  hopesView.classList.add('is-closing');
  document.body.classList.remove('hopes-open');
  hopesView.setAttribute('aria-hidden', 'true');
  document.querySelector('[data-view="hopes"]').focus();

  window.setTimeout(() => {
    hopesView.classList.remove('is-closing');
  }, 700);
}

letterRead.addEventListener('click', () => {
  const isOpen = letterEnvelope.classList.toggle('is-open');
  letterRead.setAttribute('aria-expanded', String(isOpen));
  letterRead.querySelector('span:first-child').textContent = isOpen ? 'Close the letter' : 'Open the letter';
  letterRead.querySelector('span:last-child').textContent = isOpen ? '←' : '→';

  if (isOpen) {
    window.setTimeout(() => {
      letterEnvelope.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 180);
  }
});

hopesClose.addEventListener('click', closeHopesLetter);

const togetherView = document.querySelector('#together-view');
const storyClose = document.querySelector('#story-close');
const storyScroll = togetherView.querySelector('.story-scroll');

function openTogetherStory() {
  togetherView.classList.remove('is-closing');
  togetherView.setAttribute('aria-hidden', 'false');
  togetherView.classList.add('is-open');
  document.body.classList.add('story-open');
  storyScroll.scrollTo({ top: 0, behavior: 'instant' });
  window.setTimeout(() => storyClose.focus(), 500);
}

function closeTogetherStory() {
  togetherView.classList.remove('is-open');
  togetherView.classList.add('is-closing');
  document.body.classList.remove('story-open');
  togetherView.setAttribute('aria-hidden', 'true');
  document.querySelector('[data-view="together"]').focus();

  window.setTimeout(() => {
    togetherView.classList.remove('is-closing');
  }, 700);
}

harbourActions.forEach((button) => {
  button.addEventListener('click', () => {
    if (button.dataset.view === 'together') {
      openTogetherStory();
      return;
    }

    if (button.dataset.view === 'hopes') {
      openHopesLetter();
      return;
    }

    const isAlreadyActive = button.classList.contains('is-active');

    harbourActions.forEach((item) => item.classList.remove('is-active'));

    if (isAlreadyActive) {
      welcomePanel.classList.remove('is-open');
      welcomePanelText.textContent = '';
      return;
    }

    button.classList.add('is-active');
    welcomePanelText.textContent = '';

    if (!welcomePanel.classList.contains('is-open')) {
      welcomePanel.classList.add('is-open');
    }

    window.setTimeout(() => {
      welcomePanelText.textContent = welcomeViews.hopes;
    }, 180);
  });
});

storyClose.addEventListener('click', closeTogetherStory);

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;

  if (hopesView.classList.contains('is-open')) {
    closeHopesLetter();
  } else if (togetherView.classList.contains('is-open')) {
    closeTogetherStory();
  }
});

const revealItems = togetherView.querySelectorAll('[data-reveal]');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { root: storyScroll, threshold: 0.16, rootMargin: '0px 0px -8% 0px' });

revealItems.forEach((item) => revealObserver.observe(item));

document.querySelectorAll('.photo-frame img').forEach((image) => {
  image.addEventListener('load', () => image.classList.add('is-loaded'));
  image.addEventListener('error', () => image.remove());

  if (image.complete) {
    if (image.naturalWidth > 0) image.classList.add('is-loaded');
    else image.remove();
  }
});

visibility.addEventListener('click', () => {
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  visibility.setAttribute('aria-label', isHidden ? 'Hide nickname' : 'Show nickname');
  visibility.classList.toggle('is-visible', isHidden);
  input.focus();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = input.value.trim().toLowerCase();

  if (!name) {
    message.textContent = 'The shore is waiting for your name.';
    unlock.classList.remove('has-error');
    void unlock.offsetWidth;
    unlock.classList.add('has-error');
    input.focus();
    return;
  }

  if (!allowedNames.has(name)) {
    message.textContent = 'That is not quite the name I had in mind.';
    unlock.classList.remove('has-error');
    void unlock.offsetWidth;
    unlock.classList.add('has-error');
    input.select();
    return;
  }

  const displayName = name === 'pookly' ? 'Pookly' : 'Tintin';
  welcomeName.textContent = displayName;
  message.textContent = '';
  unlock.classList.add('is-unlocking');
  welcome.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-unlocked');

  window.setTimeout(() => {
    unlock.hidden = true;
  }, 1100);
});

input.addEventListener('input', () => {
  if (message.textContent) message.textContent = '';
  unlock.classList.remove('has-error');
});

const canvas = document.querySelector('#stars');
const context = canvas.getContext('2d');
let stars = [];
let width = 0;
let height = 0;
let reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function resizeStars() {
  const scale = window.devicePixelRatio || 1;
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * scale;
  canvas.height = height * scale;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(scale, 0, 0, scale, 0, 0);

  const count = Math.min(110, Math.floor(width * height / 9500));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height * 0.62,
    r: Math.random() * 1.1 + 0.15,
    alpha: Math.random() * 0.62 + 0.18,
    speed: Math.random() * 0.012 + 0.004,
    phase: Math.random() * Math.PI * 2
  }));
}

function drawStars(time = 0) {
  context.clearRect(0, 0, width, height);

  stars.forEach((star) => {
    const pulse = reduceMotion ? star.alpha : star.alpha + Math.sin(time * star.speed + star.phase) * 0.16;
    context.beginPath();
    context.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    context.fillStyle = `rgba(220, 236, 242, ${Math.max(0.08, pulse)})`;
    context.fill();
  });

  if (!reduceMotion) requestAnimationFrame(drawStars);
}

window.addEventListener('resize', () => {
  resizeStars();
  if (reduceMotion) drawStars();
});

window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (event) => {
  reduceMotion = event.matches;
  resizeStars();
  drawStars();
});

resizeStars();
drawStars();

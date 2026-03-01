/* =============================================
   FLICKMATCH — JAVASCRIPT
   =============================================== */

/* ---- LOADER ---- */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2000);
});

/* ---- CUSTOM CURSOR ---- */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  follower.style.left = followerX + 'px';
  follower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

/* ---- NAV SCROLL STATE ---- */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ---- SCROLL REVEAL ---- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('[data-reveal], .step, .feature-card').forEach(el => {
  revealObserver.observe(el);
});

/* ---- COUNTER ANIMATION ---- */
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => {
  counterObserver.observe(el);
});

function animateCounter(el, target) {
  let start = 0;
  const duration = 1500;
  const startTime = performance.now();
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(ease * target);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/* ---- HERO SWIPE CARDS ---- */
const activeCard = document.getElementById('activeCard');
const swipeLeftIndicator = document.getElementById('swipeLeft');
const swipeRightIndicator = document.getElementById('swipeRight');

let isDragging = false;
let startX = 0, currentX = 0;

const movies = [
  { title: 'Inception', genre: 'Mind-Bender', rating: '8.8', year: '2010', runtime: '2h 28m', tags: ['Sci-Fi', 'Action', 'Thriller'], desc: 'A thief who steals corporate secrets through dream-sharing technology...', bg: 'linear-gradient(160deg, #1a0533, #071330, #0a0a1a)', poster: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg' },
  { title: 'Parasite', genre: 'Thriller', rating: '8.5', year: '2019', runtime: '2h 12m', tags: ['Drama', 'Thriller'], desc: 'Greed and class discrimination threaten the newly found symbiotic relationship...', bg: 'linear-gradient(160deg, #0a1a0a, #1a0a0a, #0a0a1a)', poster: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg' },
  { title: 'Dune', genre: 'Sci-Fi Epic', rating: '8.0', year: '2021', runtime: '2h 35m', tags: ['Sci-Fi', 'Adventure'], desc: 'A noble family becomes embroiled in a war for control over a desert planet...', bg: 'linear-gradient(160deg, #1a1200, #0a1a2d, #0a0a1a)', poster: 'https://image.tmdb.org/t/p/w500/d5NXSklpcvkCdTNbV2IZuH2v1gR.jpg' },
  { title: 'Everything Everywhere', genre: 'Multiverse', rating: '7.8', year: '2022', runtime: '2h 19m', tags: ['Action', 'Comedy', 'Sci-Fi'], desc: 'A laundromat owner is thrust into an adventure across the multiverse...', bg: 'linear-gradient(160deg, #2a0a2a, #0a1020, #0a0a1a)', poster: 'https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg' },
];

let currentMovieIndex = 0;
let swipeCount = 0;

activeCard.addEventListener('mousedown', startDrag);
activeCard.addEventListener('touchstart', startDragTouch, { passive: true });

function startDrag(e) {
  isDragging = true;
  startX = e.clientX;
  activeCard.style.transition = 'none';
  document.addEventListener('mousemove', onDrag);
  document.addEventListener('mouseup', endDrag);
}
function startDragTouch(e) {
  isDragging = true;
  startX = e.touches[0].clientX;
  activeCard.style.transition = 'none';
  document.addEventListener('touchmove', onDragTouch, { passive: true });
  document.addEventListener('touchend', endDragTouch);
}
function onDrag(e) {
  if (!isDragging) return;
  currentX = e.clientX - startX;
  updateCardPosition();
}
function onDragTouch(e) {
  if (!isDragging) return;
  currentX = e.touches[0].clientX - startX;
  updateCardPosition();
}
function updateCardPosition() {
  const rotate = currentX * 0.08;
  activeCard.style.transform = `translateX(${currentX}px) rotate(${rotate}deg)`;
  const threshold = 80;
  if (currentX > threshold) {
    swipeRightIndicator.classList.add('visible');
    swipeLeftIndicator.classList.remove('visible');
  } else if (currentX < -threshold) {
    swipeLeftIndicator.classList.add('visible');
    swipeRightIndicator.classList.remove('visible');
  } else {
    swipeLeftIndicator.classList.remove('visible');
    swipeRightIndicator.classList.remove('visible');
  }
}
function endDrag() {
  isDragging = false;
  document.removeEventListener('mousemove', onDrag);
  document.removeEventListener('mouseup', endDrag);
  finishDrag();
}
function endDragTouch() {
  isDragging = false;
  document.removeEventListener('touchmove', onDragTouch);
  document.removeEventListener('touchend', endDragTouch);
  finishDrag();
}
function finishDrag() {
  const threshold = 100;
  if (Math.abs(currentX) > threshold) {
    const dir = currentX > 0 ? 'right' : 'left';
    swipeCard(dir);
  } else {
    activeCard.style.transition = 'transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)';
    activeCard.style.transform = 'translateX(0) rotate(0)';
    swipeLeftIndicator.classList.remove('visible');
    swipeRightIndicator.classList.remove('visible');
  }
  currentX = 0;
}

window.swipeCard = function (direction) {
  swipeLeftIndicator.classList.remove('visible');
  swipeRightIndicator.classList.remove('visible');

  const cardsStack = document.getElementById('cardsStack');
  const backCard1 = cardsStack.querySelector('.card-back-1');
  const backCard2 = cardsStack.querySelector('.card-back-2');
  const cardContent = activeCard.querySelector('.card-content');
  const cardGenreTag = activeCard.querySelector('.card-genre-tag');

  const EASE = 'cubic-bezier(0.25, 0.46, 0.45, 0.94)';
  const DUR = '0.62s';
  const xOut = direction === 'right' ? 560 : -560;

  // Slide active card out and fade its text content simultaneously
  activeCard.style.transition = `transform ${DUR} ${EASE}, opacity 0.38s ease`;
  activeCard.style.transform = `translateX(${xOut}px) rotate(${direction === 'right' ? 22 : -22}deg)`;
  activeCard.style.opacity = '0';
  if (cardContent) { cardContent.style.transition = 'opacity 0.18s ease'; cardContent.style.opacity = '0'; }
  if (cardGenreTag) { cardGenreTag.style.transition = 'opacity 0.18s ease'; cardGenreTag.style.opacity = '0'; }

  // Simultaneously move behind cards forward (natural Tinder stack effect)
  if (backCard1) {
    backCard1.style.transition = `transform ${DUR} ${EASE}, opacity ${DUR} ease`;
    backCard1.style.transform = 'scale(1) translateY(0)';
    backCard1.style.opacity = '1';
  }
  if (backCard2) {
    backCard2.style.transition = `transform ${DUR} ${EASE}, opacity ${DUR} ease`;
    backCard2.style.transform = 'scale(0.94) translateY(12px)';
    backCard2.style.opacity = '0.75';
  }

  // After slide-out: silently swap all content, reset stack, spring new card in
  setTimeout(() => {
    currentMovieIndex = (currentMovieIndex + 1) % movies.length;
    const m  = movies[currentMovieIndex];
    const m1 = movies[(currentMovieIndex + 1) % movies.length];
    const m2 = movies[(currentMovieIndex + 2) % movies.length];

    // Update active card text while fully invisible
    if (cardContent) {
      cardContent.style.transition = 'none';
      cardContent.querySelector('h3').textContent = m.title;
      const meta = cardContent.querySelectorAll('.card-meta span');
      meta[0].textContent = `⭐ ${m.rating}`;
      meta[1].textContent = m.year;
      meta[2].textContent = m.runtime;
      cardContent.querySelectorAll('.card-tags span').forEach((tag, i) => { tag.textContent = m.tags[i] || ''; });
      cardContent.querySelector('.card-desc').textContent = m.desc;
    }
    if (cardGenreTag) { cardGenreTag.style.transition = 'none'; cardGenreTag.textContent = m.genre; }
    const cardBg = activeCard.querySelector('.card-bg');
    cardBg.style.background = m.poster ? `url('${m.poster}') center/cover no-repeat` : m.bg;

    // Reset behind cards silently with correct upcoming posters
    if (backCard1) {
      backCard1.style.transition = 'none';
      backCard1.style.transform = 'scale(0.94) translateY(12px)';
      backCard1.style.opacity = '0.75';
      const bg1 = backCard1.querySelector('.card-bg');
      if (bg1) bg1.style.background = m1.poster ? `url('${m1.poster}') center/cover no-repeat` : m1.bg;
      const h1 = backCard1.querySelector('h3'); if (h1) h1.textContent = m1.title;
    }
    if (backCard2) {
      backCard2.style.transition = 'none';
      backCard2.style.transform = 'scale(0.88) translateY(24px)';
      backCard2.style.opacity = '0.5';
      const bg2 = backCard2.querySelector('.card-bg');
      if (bg2) bg2.style.background = m2.poster ? `url('${m2.poster}') center/cover no-repeat` : m2.bg;
      const h2 = backCard2.querySelector('h3'); if (h2) h2.textContent = m2.title;
    }

    // Snap to slight offset, then spring in with content fading in after card appears
    activeCard.style.transition = 'none';
    activeCard.style.transform = `translateX(${direction === 'right' ? -18 : 18}px) rotate(${direction === 'right' ? -3 : 3}deg)`;
    activeCard.style.opacity = '0';

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        activeCard.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.15, 0.64, 1), opacity 0.28s ease';
        activeCard.style.transform = 'translateX(0) rotate(0)';
        activeCard.style.opacity = '1';
        setTimeout(() => {
          if (cardContent) { cardContent.style.transition = 'opacity 0.22s ease'; cardContent.style.opacity = '1'; }
          if (cardGenreTag) { cardGenreTag.style.transition = 'opacity 0.22s ease'; cardGenreTag.style.opacity = '1'; }
        }, 70);
      });
    });
  }, 560);

  if (direction === 'right') {
    swipeCount++;
    if (swipeCount % 3 === 0) showMatchNotification();
  }
};

function showMatchNotification() {
  const badge = document.querySelector('.badge-match');
  badge.style.animation = 'none';
  badge.style.transform = 'scale(1.2)';
  badge.style.borderColor = 'rgba(255,61,106,0.5)';
  badge.style.background = 'rgba(255,61,106,0.2)';
  setTimeout(() => {
    badge.style.transform = '';
    badge.style.borderColor = '';
    badge.style.background = '';
    badge.style.animation = '';
  }, 1000);
}

window.superLike = function () {
  activeCard.style.transition = 'transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.4s ease';
  activeCard.style.transform = 'translateY(-120%) scale(1.05)';
  activeCard.style.opacity = '0';
  setTimeout(() => {
    swipeCard('right');
  }, 200);
};

/* ---- DEMO SWIPE ---- */
let demoIndex = 0;
const demoCards = ['demoCard1', 'demoCard2', 'demoCard3'];
let demoLikeCount = 0;

window.demoSwipe = function (direction) {
  const currentCard = document.getElementById(demoCards[demoIndex]);
  if (!currentCard) return;
  const xOut = direction === 'right' ? 200 : -200;
  currentCard.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
  currentCard.style.transform = `translateX(${xOut}px) translateX(-50%) rotate(${direction === 'right' ? 15 : -15}deg)`;
  currentCard.style.opacity = '0';
  currentCard.classList.remove('active');

  if (direction === 'right') demoLikeCount++;

  setTimeout(() => {
    demoIndex++;
    if (demoIndex < demoCards.length) {
      const next = document.getElementById(demoCards[demoIndex]);
      if (next) next.classList.add('active');
    }
    if (demoIndex >= demoCards.length || demoLikeCount >= 2) {
      document.getElementById('demoMatch').classList.add('visible');
    }
  }, 350);
};

window.resetDemo = function () {
  demoIndex = 0;
  demoLikeCount = 0;
  document.getElementById('demoMatch').classList.remove('visible');
  demoCards.forEach((id, i) => {
    const card = document.getElementById(id);
    if (card) {
      card.style.transition = 'none';
      card.style.transform = '';
      card.style.opacity = '';
      card.classList.remove('active');
      if (i === 0) card.classList.add('active');
    }
  });
};

/* ---- MOOD TAGS (Features section) ---- */
document.querySelectorAll('.mood-tag').forEach(tag => {
  tag.addEventListener('click', function () {
    document.querySelectorAll('.mood-tag').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
  });
});

/* ---- PARALLAX ORBS ---- */
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  document.querySelectorAll('.orb').forEach((orb, i) => {
    const factor = (i % 2 === 0) ? 1 : -0.7;
    orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
});

/* ---- SMOOTH ANCHOR SCROLLING ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ---- STORE BUTTON RIPPLE ---- */
document.querySelectorAll('.store-btn, .btn-primary, .nav-cta').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      position: absolute;
      left: ${e.clientX - rect.left - size / 2}px;
      top: ${e.clientY - rect.top - size / 2}px;
      width: ${size}px;
      height: ${size}px;
      background: rgba(255,255,255,0.15);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.6s ease-out forwards;
      pointer-events: none;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Add ripple keyframes
const style = document.createElement('style');
style.textContent = `@keyframes ripple { to { transform: scale(2.5); opacity: 0; } }`;
document.head.appendChild(style);

console.log('🎬 FlickMatch loaded — Let the movie nights begin! 💕');

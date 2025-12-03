const heroBg = document.querySelector('.hero-bg');
const hero = document.querySelector('.hero');
const timeButtons = document.querySelectorAll('.time-btn');

const heroImages = {
  morning: 'images/morning.jpg',
  day: 'images/day.jpg',
  evening: 'images/evening.jpg',
  night: 'images/night.jpg'
};
const moodButtons = document.querySelectorAll('.mood-btn');
const musicBtn = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');
const enterWorldBtn = document.getElementById('enterWorld');
const modal = document.getElementById('otherWorldModal');
const closeModal = document.getElementById('closeModal');
const chests = document.querySelectorAll('.chest');
const result = document.getElementById('result');
const restartBtn = document.getElementById('restartGame');

// Открыть модальное окно
enterWorldBtn.addEventListener('click', () => {
  modal.classList.remove('hidden');
});

// Закрыть модальное окно
closeModal.addEventListener('click', () => {
  modal.classList.add('hidden');
  resetGame();
});

// Логика игры
chests.forEach(chest => {
  chest.addEventListener('click', () => {
    const hasArtifact = chest.dataset.hasArtifact === 'true';
    chest.style.backgroundImage = hasArtifact 
      ? "url('images/chest-open-artifact.png')" 
      : "url('images/chest-open-empty.png')";
    result.textContent = hasArtifact ? "Ты нашёл артефакт! Золото твоё!" : "Пусто, попробуй другой сундук.";
  });
});

// Перезапуск игры
restartBtn.addEventListener('click', () => {
  resetGame();
});

function resetGame() {
  chests.forEach(c => c.style.backgroundImage = "url('images/chest-closed.png')");
  result.textContent = "";
}


musicBtn.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play();
    musicBtn.classList.add('playing');
  } else {
    bgMusic.pause();
    musicBtn.classList.remove('playing');
  }
});


function applyMood(moodKey) {
  // удаляем все предыдущие
  document.body.classList.remove('mood-calm','mood-energetic','mood-mysterious');
  // добавляем выбранное
  document.body.classList.add('mood-' + moodKey);

  // подсвечиваем активную кнопку
  moodButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mood === moodKey);
  });
}

// кнопки
moodButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    applyMood(btn.dataset.mood);
  });
});

// при загрузке — умиротворённый по умолчанию
document.addEventListener('DOMContentLoaded', () => {
  applyMood('calm');
});


function changeHeroBg(timeKey) {
  if (!heroBg || !heroImages[timeKey]) return;

  heroBg.classList.add('fade-out');
  setTimeout(() => {
    heroBg.style.backgroundImage = `url('${heroImages[timeKey]}')`;
    heroBg.classList.remove('fade-out');
  }, 300);
}

function updateActiveButton(timeKey) {
  timeButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.time === timeKey);
  });
}

function applyTheme(timeKey) {
  // определяем время, если авто
  if (timeKey === 'auto') {
    const h = new Date().getHours();
    if (h >= 5 && h < 11) timeKey = 'morning';
    else if (h >= 11 && h < 17) timeKey = 'day';
    else if (h >= 17 && h < 22) timeKey = 'evening';
    else timeKey = 'night';
  }

  document.body.classList.remove('theme-morning','theme-day','theme-evening','theme-night');
  document.body.classList.add('theme-' + timeKey);

  changeHeroBg(timeKey);
  updateActiveButton(timeKey);
}

// Кнопки
timeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    applyTheme(btn.dataset.time);
  });
});

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
  const h = new Date().getHours();
  let initialTime;
  if (h >= 5 && h < 11) initialTime = 'morning';
  else if (h >= 11 && h < 17) initialTime = 'day';
  else if (h >= 17 && h < 22) initialTime = 'evening';
  else initialTime = 'night';

  applyTheme(initialTime);
});

// Параллакс
hero.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  heroBg.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
});
hero.addEventListener('mouseleave', () => {
  heroBg.style.transform = 'scale(1)';
});

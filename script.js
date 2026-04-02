// ===== Список отзывов =====
const reviews = [
  "Кот не оценил товар — 1⭐",
  "Заказал не то, но виноваты вы",
  "Не открывал, но уже не нравится",
  "Муж сказал дорого — минус звезда",
  "Ставлю 1⭐ чтобы вы старались",
  "Доставка слишком быстрая — подозрительно!",
  "Фото на сайте не совпадает — ужас",
  "Товар вызвал у меня слёзы… от злости",
  "Инструкция слишком понятная — не понравилось",
  "Подарок детям не понравился — 1⭐"
];

// ===== GIF для каждого отзыва =====
const reviewGifs = {
  "Кот не оценил товар — 1⭐": "https://media.giphy.com/media/3o6ZtaO9BZHcOjmErm/giphy.gif",
  "Заказал не то, но виноваты вы": "https://media.giphy.com/media/9Y5BbDSkSTiY8/giphy.gif",
  "Не открывал, но уже не нравится": "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif",
  "Муж сказал дорого — минус звезда": "https://media.giphy.com/media/3o7aD2saalBwwftBIY/giphy.gif",
  "Ставлю 1⭐ чтобы вы старались": "https://media.giphy.com/media/ICOgUNjpvO0PC/giphy.gif",
  "Доставка слишком быстрая — подозрительно!": "https://media.giphy.com/media/13CoXDiaCcCoyk/giphy.gif",
  "Фото на сайте не совпадает — ужас": "https://media.giphy.com/media/3o6ZtaO9BZHcOjmErm/giphy.gif",
  "Товар вызвал у меня слёзы… от злости": "https://media.giphy.com/media/9Y5BbDSkSTiY8/giphy.gif",
  "Инструкция слишком понятная — не понравилось": "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif",
  "Подарок детям не понравился — 1⭐": "https://media.giphy.com/media/3o7aD2saalBwwftBIY/giphy.gif"
};

// ===== Таймер =====
let time = 20;
let timer;

function startTimer() {
  time = 20;
  document.getElementById("timer").innerText = time;
  if (timer) clearInterval(timer);

  timer = setInterval(() => {
    time--;
    document.getElementById("timer").innerText = time;
    if (time <= 0) {
      clearInterval(timer);
      alert("Время вышло 😢");
      document.getElementById("answer").value = "";
      document.getElementById("review").innerText = "Нажмите 🎡 чтобы крутить рулетку";
      document.getElementById("gif").style.display = "none";
    }
  }, 1000);
}

// ===== Web Speech API озвучка =====
function speak(text) {
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ru-RU";
  utter.pitch = 1.2;
  utter.rate = 0.9;
  speechSynthesis.speak(utter);
}

// ===== Генерация прикола =====
function generateFunnyResponse(text) {
  const phrases = [
    "Ого… ты сейчас реально разозлил клиента!",
    "Ты это отправляешь или кричишь в пустоту?",
    "Эта фраза может убить рейтинг… хаха",
    "Слишком много букв, мало смысла… но весело",
    "Спокойно, дыхни… клиент это переживет",
    "Ты сделал смелый ход… слишком смелый"
  ];
  return phrases[Math.floor(Math.random() * phrases.length)];
}

// ===== Показ GIF =====
function showGifForReview(reviewText) {
  const gifElement = document.getElementById("gif");
  const gifUrl = reviewGifs[reviewText] || "https://media.giphy.com/media/13CoXDiaCcCoyk/giphy.gif";
  gifElement.src = gifUrl;
  gifElement.style.display = "block";
}

// ===== Рулетка =====
function spin() {
  const reviewBlock = document.getElementById("review");
  reviewBlock.innerText = "Крутим... 🎡";

  let spins = 0;
  const spinInterval = setInterval(() => {
    reviewBlock.innerText = reviews[Math.floor(Math.random() * reviews.length)];
    spins++;
    if (spins > 10) {
      clearInterval(spinInterval);
      const finalReview = reviews[Math.floor(Math.random() * reviews.length)];
      reviewBlock.innerText = finalReview;

      // НЕ показываем GIF здесь!
      // showGifForReview(finalReview); // убрали

      startTimer();
    }
  }, 100);
}

// ===== Кнопка “Ответить” =====
document.getElementById("submit-answer").addEventListener("click", () => {
  if (timer) clearInterval(timer);

  const text = document.getElementById("answer").value;
  const funnyText = generateFunnyResponse(text);
  speak(funnyText);

  // ПОКАЗЫВАЕМ GIF только после ответа
  const currentReview = document.getElementById("review").innerText;
  showGifForReview(currentReview);

  // очищаем поле через 4 сек
  setTimeout(() => {
    document.getElementById("answer").value = "";
    document.getElementById("gif").style.display = "none";
    document.getElementById("review").innerText = "Нажмите 🎡 чтобы крутить рулетку";
  }, 4000);
});

// Привязка кнопки к функции рулетки
document.getElementById("wildberries-spin").addEventListener("click", spin);
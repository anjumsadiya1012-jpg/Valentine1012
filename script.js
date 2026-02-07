// MUSIC + START
function startJourney() {
  const music = document.getElementById("bgMusic");
  music.play().catch(() => {});
  hideAll();
  document.getElementById("giftsPage").classList.remove("hidden");
}

// PAGE CONTROL
function hideAll() {
  document.querySelectorAll(".container").forEach(div => {
    div.classList.add("hidden");
  });
}

function openQuiz() {
  hideAll();
  resetQuiz();
  document.getElementById("quizPage").classList.remove("hidden");
}

function openLetter() {
  hideAll();
  document.getElementById("letterPage").classList.remove("hidden");
}

function openRose() {
  hideAll();
  document.getElementById("rosePage").classList.remove("hidden");
}

function backToGifts() {
  hideAll();
  document.getElementById("giftsPage").classList.remove("hidden");
}

// QUIZ LOGIC
function nextQ(num) {
  document.getElementById("q" + (num - 1)).classList.add("hidden");
  document.getElementById("q" + num).classList.remove("hidden");
}

function resetQuiz() {
  document.getElementById("q1").classList.remove("hidden");
  document.getElementById("q2").classList.add("hidden");
  document.getElementById("q3").classList.add("hidden");
}

// HEARTS
const heartBox = document.querySelector(".hearts");

setInterval(() => {
  const heart = document.createElement("span");
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (3 + Math.random() * 3) + "s";
  heartBox.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}, 300);
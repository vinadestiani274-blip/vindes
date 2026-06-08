// Typing Effect

const words = ["Mahasiswa", "Fast Learner", "Team Player", "Time Management"];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {
  let currentWord = words[wordIndex];

  if (!deleting) {
    typingElement.textContent = currentWord.substring(0, charIndex);

    charIndex++;

    if (charIndex > currentWord.length) {
      deleting = true;

      setTimeout(typeEffect, 1000);

      return;
    }
  } else {
    typingElement.textContent = currentWord.substring(0, charIndex);

    charIndex--;

    if (charIndex < 0) {
      deleting = false;

      wordIndex++;

      if (wordIndex >= words.length) {
        wordIndex = 0;
      }
    }
  }

  setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();

// Scroll Animation

const revealElements = document.querySelectorAll(".reveal");

function reveal() {
  revealElements.forEach((item) => {
    const windowHeight = window.innerHeight;

    const elementTop = item.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      item.classList.add("active");
    }
  });
}

window.addEventListener("scroll", reveal);

reveal();
window.addEventListener("scroll", () => {
  const winScroll = document.documentElement.scrollTop;

  const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const scrolled = (winScroll / height) * 100;

  document.getElementById("progress-bar").style.width = scrolled + "%";
});
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

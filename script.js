const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const yesTexts = [
  "Think about us 💭",
  "Think again 💞",
  "One more time 💘",
  "Last chance, my Valentine 🌹"
];

let yesCount = 0;

// YES button flow
yesBtn.addEventListener("click", () => {
  if (yesCount < yesTexts.length) {
    yesBtn.textContent = yesTexts[yesCount++];
  } else {
    // Redirect to static loading page
    window.location.href = "loading.html";
  }
});

// NO button movement inside container
function moveNoButton() {
  const container = document.querySelector(".container");
  const maxX = container.offsetWidth - noBtn.offsetWidth - 10;
  const maxY = container.offsetHeight - noBtn.offsetHeight - 10;

  noBtn.style.left = Math.random() * maxX + "px";
  noBtn.style.top = Math.random() * maxY + "px";
  noBtn.style.transform = `rotate(${Math.random()*40-20}deg)`;

  if (navigator.vibrate) navigator.vibrate(50);
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

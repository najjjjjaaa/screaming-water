const startBtn = document.getElementById("startBtn");
const bottleContainer = document.getElementById("bottleContainer");
const drinkBtn = document.getElementById("drinkBtn");
const screamAudio = document.getElementById("screamAudio");

let screamTimeout;

startBtn.addEventListener("click", () => {
  startBtn.classList.add("hidden");
  bottleContainer.classList.remove("hidden");

  // Scream after 5 seconds if not clicked
  screamTimeout = setTimeout(() => {
    scream();
  }, 5000);
});

drinkBtn.addEventListener("click", () => {
  clearTimeout(screamTimeout);
  scream();
});

function scream() {
  screamAudio.currentTime = 0;
  screamAudio.play();
}

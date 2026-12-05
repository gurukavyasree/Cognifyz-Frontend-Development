const moodButton = document.getElementById("moodButton");
moodButton.addEventListener("click", () => {
  document.body.classList.toggle("mood-change");
  moodButton.textContent = document.body.classList.contains("mood-change")
    ? "Mood changed! 🌈" : "Change the mood ✨";
});

document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loading-screen");
  const percentText = document.querySelector(".loading-percent");

  let count = 0;
  const interval = setInterval(() => {
    count++;
    percentText.textContent = count + "%";
    if (count >= 100) {
      clearInterval(interval);

      loader.style.transition = "opacity 0.6s ease";
      loader.style.opacity = "0";
      setTimeout(() => loader.style.display = "none", 600);
    }
  }, 30);
});

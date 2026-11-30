const loader = document.getElementById("page-loader");
const titleEl = document.getElementById("loader-title");

// タイトルセット
titleEl.textContent = document.title;

//初回時
window.addEventListener("load", () => {
  loader.classList.add("show-title");

  setTimeout(() => {
    loader.classList.add("fadeout-up");
  }, 800);

  setTimeout(() => {
    loader.style.opacity = 0;
  }, 1800);
});

// ページ移動時に動く
window.addEventListener("beforeunload", () => {
  loader.style.opacity = 1;
  loader.classList.remove("fadeout-up", "show-title");
  loader.classList.add("fadein-down");
});

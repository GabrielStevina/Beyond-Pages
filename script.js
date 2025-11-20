document.querySelector(".explore-btn").addEventListener("click", () => {
  window.scrollTo({
    top: document.querySelector(".destinations").offsetTop - 40,
    behavior: "smooth",
  });
});

const root = document.documentElement;
try {
  root.dataset.theme = localStorage.theme || "";
} catch {}
document.querySelector(".theme")?.addEventListener("click", () => {
  root.dataset.theme =
    getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
  try {
    localStorage.theme = root.dataset.theme;
  } catch {}
});
document
  .querySelector(".mast details")
  ?.addEventListener("keydown", (event) => {
    if (event.key === "Escape") event.currentTarget.open = false;
  });

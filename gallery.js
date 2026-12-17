const screenImage = document.getElementById("screen");
const caption = document.querySelector("figcaption");
const choices = document.querySelectorAll(".thumbs button");

for (const button of choices) {
  button.addEventListener("click", () => {
    screenImage.src = button.querySelector("img").src;
    screenImage.alt = button.getAttribute("aria-label");
    caption.textContent = screenImage.alt;
    for (const option of choices) option.setAttribute("aria-pressed", String(option === button));
  });
}

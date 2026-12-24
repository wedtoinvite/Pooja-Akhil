import { initTemple } from "./temple.js";
import { initMusic } from "./music.js";
import { initAnimations } from "./animations.js";

const openButton = document.querySelector("#enterButton");
const intro = document.querySelector("#intro");
const content = document.querySelector("#siteContent");

initTemple(document.querySelector("#templeScene"), openButton);
initMusic();

openButton.addEventListener("click", () => {
  intro.classList.add("is-opening");
  content.scrollIntoView({ behavior: "smooth" });
});
initAnimations();

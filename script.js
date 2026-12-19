// 1. Switch worlds! Each name has a matching set of colors in style.css.
const worlds = ["Overworld", "Nether", "End Dimension", "Cozy Pastel"];
let world = 0;
const vibeButton = document.querySelector("#vibe");

// Save your own status so it can come back after a quick adventure.
const badge = document.querySelector(".status");
const myStatus = badge.textContent;
let timer;

vibeButton.onclick = function () {
  world = world + 1;
  if (world === worlds.length) world = 0; // Back to the beginning!

  const name = worlds[world];
  document.documentElement.dataset.world = name;
  document.querySelector("#biome").textContent = name;
  vibeButton.setAttribute("aria-label", "Switch biome, currently " + name);

  // 3000 milliseconds is three seconds. Switch again to restart the timer.
  badge.textContent = "Exploring " + name;
  clearTimeout(timer);
  timer = setTimeout(function () {
    badge.textContent = myStatus;
  }, 3000);
};

// 2. Mine a block. Try changing the numbers or inventing a new prize.
let blocks = 0;
const reward = document.querySelector("#reward");

document.querySelector("#mine").onclick = function () {
  blocks = blocks + 1;
  document.querySelector("#count").textContent = blocks;

  // Three equals signs ask: are these exactly the same?
  if (blocks === 10) reward.textContent = "You dug up a ruby!";
  if (blocks === 25) reward.textContent = "You found diamonds!";
  if (blocks === 50) reward.textContent = "New title: Tunnel Legend!";
};

// 3. The ! flips hidden from true to false, or back again.
const chest = document.querySelector("#open");
const secret = document.querySelector("#secret");
const action = document.querySelector("#action");

chest.onclick = function () {
  secret.hidden = !secret.hidden;
  chest.setAttribute("aria-expanded", !secret.hidden);
  if (secret.hidden) {
    action.textContent = "Open secret chest";
  } else {
    action.textContent = "Close secret chest";
  }
};

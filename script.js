const noMessages = [
  "Think once again 🥺",
  "Are you really sure? 💔",
  "Just try the green button once 😉",
  "My heart is waiting 💘",
  "Itna bhi bhaav mat khao 😭",
  "Green wala acha lag raha hai na? 💚"
];

let noCount = 0;

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const response = document.getElementById("response");
const btnBox = document.getElementById("btnBox");
const textMsg = document.getElementById("textMsg");

noBtn.addEventListener("click", () => {
  response.innerText = noMessages[noCount % noMessages.length];
  noCount++;
});

yesBtn.addEventListener("click", () => {
  btnBox.style.display = "none";
  textMsg.innerHTML = `
    You just made my world brighter 🌍💖<br><br>
    I’m so lucky to have you ❤️
  `;
  response.innerHTML = `<div class="hearts">💖 💘 💕 💗 💓</div>`;
});
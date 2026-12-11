
const stars = document.getElementById("stars");

function createHeart() {
  const heart = document.createElement("div");

  heart.className = "heart";
  heart.textContent = ["💖", "💕", "✨", "💜", "🌸"][
    Math.floor(Math.random() * 5)
  ];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "-40px";
  heart.style.fontSize = (15 + Math.random() * 25) + "px";
  heart.style.animationDuration = (4 + Math.random() * 5) + "s";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 9000);
}

setInterval(createHeart, 350);

function openGift() {
  document.getElementById("giftMessage").innerHTML =
    "🎁💖 Сюрприз! Пусть каждый день будет наполнен радостью, счастьем и чудесами! 💖🎁";

  document.getElementById("giftBtn").textContent =
    "💗 Подарок открыт!";
    
  document.getElementById("giftBtn").disabled = true;

  for (let i = 0; i < 30; i++) {
    setTimeout(createHeart, i * 80);
  }
}

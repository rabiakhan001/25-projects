const wheel = document.getElementById("wheel");
const result = document.getElementById("result");

const prizes = [
  "🎁 Gift",
  "💰 100 PKR",
  "😢 Try Again",
  "🔥 Jackpot",
  "🍫 Chocolate",
  "🎉 Bonus"
];

let rotation = 0;

function spinWheel() {
  result.textContent = "";

  // Random spin (multiple rounds + random angle)
  const spinAngle = Math.floor(3000 + Math.random() * 3000);
  rotation += spinAngle;

  wheel.style.transform = `rotate(${rotation}deg)`;

  // Calculate result after spin
  setTimeout(() => {
    const actualDeg = rotation % 360;
    const slice = Math.floor((360 - actualDeg) / 60) % prizes.length;
    result.textContent = `You got: ${prizes[slice]} 🎉`;
  }, 4000);
}
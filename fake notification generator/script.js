const notificationArea = document.getElementById("notificationArea");

const messages = [
  "New message received 📩",
  "Battery low 🔋",
  "Update available ⬇️",
  "New follower 👤",
  "Meeting in 10 minutes ⏰",
  "Storage almost full 💾"
];

let intervalTime = 2000;  // initial interval
let generatorInterval;
const maxNotifications = 6;  // max visible notifications
const minInterval = 700;     // minimum interval
const speedDecrease = 150;   // how much faster per step

function startGenerator() {
  notificationArea.innerHTML = "";
  intervalTime = 2000;

  clearInterval(generatorInterval);
  generatorInterval = setInterval(createNotification, intervalTime);
}

function stopGenerator() {
  clearInterval(generatorInterval);
}

function createNotification() {
  // Don't exceed max notifications
  if (notificationArea.children.length >= maxNotifications) return;

  const notification = document.createElement("div");
  notification.className = "notification";
  notification.textContent = messages[Math.floor(Math.random() * messages.length)];

  // Remove on click
  notification.onclick = () => notification.remove();

  notificationArea.prepend(notification);

  // Auto remove after 6s (optional)
  setTimeout(() => notification.remove(), 6000);

  // Gradually increase speed but don't go below minimum
  if (intervalTime > minInterval) {
    intervalTime -= speedDecrease;
    clearInterval(generatorInterval);
    generatorInterval = setInterval(createNotification, intervalTime);
  }
}
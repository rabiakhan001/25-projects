let timer;

function startCountdown() {
    clearInterval(timer);

    const input = document.getElementById("targetDate").value;
    const message = document.getElementById("message");

    if (!input) {
        message.className = "text-danger";
        message.innerText = "Please select a date and time.";
        return;
    }

    const targetTime = new Date(input).getTime();
    const now = new Date().getTime();

    if (targetTime <= now) {
        message.className = "text-danger";
        message.innerText = "Please select a future date and time.";
        return;
    }

    message.innerText = "";

    timer = setInterval(() => {
        const currentTime = new Date().getTime();
        const diff = targetTime - currentTime;

        if (diff <= 0) {
            clearInterval(timer);
            showCompleted();
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        updateUI(days, hours, minutes, seconds);
    }, 1000);
}

function updateUI(days, hours, minutes, seconds) {
    document.getElementById("days").innerText = formatTime(days);
    document.getElementById("hours").innerText = formatTime(hours);
    document.getElementById("minutes").innerText = formatTime(minutes);
    document.getElementById("seconds").innerText = formatTime(seconds);
}

function formatTime(value) {
    return value < 10 ? "0" + value : value;
}

function showCompleted() {
    document.getElementById("message").className = "text-success fw-semibold";
    document.getElementById("message").innerText = "🎉 Countdown completed!";
}

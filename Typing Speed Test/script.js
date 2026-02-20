const paragraphs = [
    "Practice makes perfect and typing faster improves productivity.",
    "JavaScript is a powerful language used to build interactive websites.",
    "Consistency and focus help improve typing speed over time.",
    "Learning by building projects makes concepts easy to understand."
];

const textDisplay = document.getElementById("textDisplay");
const inputBox = document.getElementById("inputBox");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");

let time = 60;
let timer;
let charIndex = 0;
let mistakes = 0;
let isTyping = false;

/* Start Test */
function startTest() {
    resetTest();

    const text = paragraphs[Math.floor(Math.random() * paragraphs.length)];
    textDisplay.innerHTML = "";

    text.split("").forEach(char => {
        const span = document.createElement("span");
        span.innerText = char;
        textDisplay.appendChild(span);
    });

    inputBox.disabled = false;
    inputBox.focus();
    isTyping = true;

    timer = setInterval(updateTime, 1000);
}

/* Timer */
function updateTime() {
    if (time > 0) {
        time--;
        timeEl.innerText = time;
        calculateWPM();
    } else {
        stopTest();
    }
}

/* Typing Logic */
inputBox.addEventListener("input", () => {
    if (!isTyping) return;

    const characters = textDisplay.querySelectorAll("span");
    const typedValue = inputBox.value.split("");

    characters.forEach((char, index) => {
        if (typedValue[index] == null) {
            char.classList.remove("correct", "incorrect");
        } else if (typedValue[index] === char.innerText) {
            char.classList.add("correct");
            char.classList.remove("incorrect");
        } else {
            char.classList.add("incorrect");
            char.classList.remove("correct");
        }
    });

    mistakes = document.querySelectorAll(".incorrect").length;
    charIndex = typedValue.length;

    calculateAccuracy();
});

/* WPM */
function calculateWPM() {
    const wordsTyped = charIndex / 5;
    const minutes = (60 - time) / 60;
    wpmEl.innerText = minutes > 0 ? Math.round(wordsTyped / minutes) : 0;
}

/* Accuracy */
function calculateAccuracy() {
    const correctChars = charIndex - mistakes;
    const accuracy = charIndex === 0 ? 100 : Math.round((correctChars / charIndex) * 100);
    accuracyEl.innerText = accuracy;
}

/* Stop Test + Show Results */
function stopTest() {
    if (!isTyping) return;

    clearInterval(timer);
    inputBox.disabled = true;
    isTyping = false;

    document.getElementById("finalWPM").innerText = wpmEl.innerText;
    document.getElementById("finalAccuracy").innerText = accuracyEl.innerText;
    document.getElementById("timeUsed").innerText = 60 - time;

    const modal = new bootstrap.Modal(document.getElementById("resultModal"));
    modal.show();
}

/* Reset */
function resetTest() {
    clearInterval(timer);
    time = 60;
    charIndex = 0;
    mistakes = 0;
    isTyping = false;
    inputBox.value = "";
    timeEl.innerText = time;
    wpmEl.innerText = 0;
    accuracyEl.innerText = 100;
}

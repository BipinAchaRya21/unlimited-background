const startBtn = document.querySelector("#start");
const stopBtn = document.querySelector("#stop");
const copyBtn = document.querySelector("#copy");
const colorCode = document.querySelector("#colorCode");
const speedSlider = document.querySelector("#speed");
const speedValue = document.querySelector("#speedValue");

let intervalId = null;
let currentSpeed = 1000;
let autoStopTimeout = null;

// Generate Random HEX Color
function randomColor() {
    const hex = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += hex[Math.floor(Math.random() * 16)];
    }

    return color;
}

// Start Changing Color
function startChangingColor() {
    if (!intervalId) {

        startBtn.disabled = true;

        intervalId = setInterval(() => {
            const newColor = randomColor();
            document.body.style.backgroundColor = newColor;
            colorCode.textContent = newColor;
        }, currentSpeed);

        // Auto stop after 10 seconds
        autoStopTimeout = setTimeout(() => {
            stopChangingColor();
        }, 10000);
    }
}

// Stop Changing Color
function stopChangingColor() {
    clearInterval(intervalId);
    clearTimeout(autoStopTimeout);
    intervalId = null;
    startBtn.disabled = false;
}

// Copy to Clipboard
copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(colorCode.textContent);
    alert("Color Copied!");
});

// Speed Control
speedSlider.addEventListener("input", () => {
    currentSpeed = speedSlider.value;
    speedValue.textContent = currentSpeed;

    if (intervalId) {
        clearInterval(intervalId);
        intervalId = setInterval(() => {
            const newColor = randomColor();
            document.body.style.backgroundColor = newColor;
            colorCode.textContent = newColor;
        }, currentSpeed);
    }
});

startBtn.addEventListener("click", startChangingColor);
stopBtn.addEventListener("click", stopChangingColor);

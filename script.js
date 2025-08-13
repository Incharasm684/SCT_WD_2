let startTime, elapsedTime = 0, timerInterval;
let running = false;
let lapCounter = 1;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

document.getElementById("startBtn").addEventListener("click", start);
document.getElementById("pauseBtn").addEventListener("click", pause);
document.getElementById("resetBtn").addEventListener("click", reset);
document.getElementById("lapBtn").addEventListener("click", lap);

function start() {
  if (!running) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateTime, 10);
    running = true;
  }
}

function pause() {
  clearInterval(timerInterval);
  running = false;
}

function reset() {
  clearInterval(timerInterval);
  running = false;
  elapsedTime = 0;
  lapCounter = 1;
  display.textContent = "00:00:00.000";
  laps.innerHTML = "";
}

function lap() {
  if (running) {
    const li = document.createElement("li");
    li.textContent = `Lap ${lapCounter}: ${display.textContent}`;
    laps.appendChild(li);
    lapCounter++;
  }
}

function updateTime() {
  elapsedTime = Date.now() - startTime;
  let hours = Math.floor(elapsedTime / 3600000);
  let minutes = Math.floor((elapsedTime % 3600000) / 60000);
  let seconds = Math.floor((elapsedTime % 60000) / 1000);
  let milliseconds = elapsedTime % 1000;

  hours = String(hours).padStart(2, "0");
  minutes = String(minutes).padStart(2, "0");
  seconds = String(seconds).padStart(2, "0");
  milliseconds = String(milliseconds).padStart(3, "0");

  display.textContent = `${hours}:${minutes}:${seconds}.${milliseconds}`;
}

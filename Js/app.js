const startStopBtn = document.getElementById("startStopBtn");
const resetBtn = document.getElementById("resetBtn");
const timer = document.getElementById("timer");

let seconds = 0;
let minutes = 0;
let hours = 0;

let timerInterval = null;
let timerStatus = "stopped";

function stopWatch() {
  seconds++;

  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }

  if (minutes === 60) {
    minutes = 0;
    hours++;
  }

  const displaySeconds = seconds < 10 ? "0" + seconds : seconds;
  const displayMinutes = minutes < 10 ? "0" + minutes : minutes;
  const displayHours = hours < 10 ? "0" + hours : hours;

  timer.innerText =
    `${displayHours}:${displayMinutes}:${displaySeconds}`;
}

startStopBtn.addEventListener("click", function () {

  if (timerStatus === "stopped") {

    timerInterval = setInterval(stopWatch, 1000);

    startStopBtn.innerHTML =
      '<i class="bi bi-pause-fill"></i>';

    startStopBtn.style.backgroundColor = "orange";

    timerStatus = "started";

  } else {

    clearInterval(timerInterval);

    startStopBtn.innerHTML =
      '<i class="bi bi-play-fill"></i>';

    startStopBtn.style.backgroundColor = "green";

    timerStatus = "stopped";
  }

});

resetBtn.addEventListener("click", function () {

  clearInterval(timerInterval);

  seconds = 0;
  minutes = 0;
  hours = 0;

  timer.innerText = "00:00:00";

  startStopBtn.innerHTML =
    '<i class="bi bi-play-fill"></i>';

  startStopBtn.style.backgroundColor = "green";

  timerStatus = "stopped";

});
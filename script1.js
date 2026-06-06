let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;
let running = false;

function updateDisplay() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;

  document.getElementById("display").innerText = h + ":" + m + ":" + s;
}

function stopwatch() {
  seconds++;

  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }

  if (minutes === 60) {
    minutes = 0;
    hours++;
  }

  updateDisplay();
}

function startStopwatch() {
  if (!running) {
    timer = setInterval(stopwatch, 1000);
    running = true;
  }
}

function pauseStopwatch() {
  clearInterval(timer);
  running = false;
}

function resetStopwatch() {
  clearInterval(timer);
  seconds = 0;
  minutes = 0;
  hours = 0;
  running = false;
  updateDisplay();
  document.getElementById("laps").innerHTML = "";
}

function lapTime() {
  if (running) {
    let lap = document.createElement("li");
    lap.innerText = "Lap: " + document.getElementById("display").innerText;
    document.getElementById("laps").appendChild(lap);
  }
}
const motivations = document.querySelectorAll(".motivations");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const startTimer = document.querySelector(".start-timer");
const stopTimer = document.querySelector(".stop-timer");
let timeValue = document.querySelector(".timer-time");
const pauseTimer = document.querySelector(".pause-timer");
const resetTimer = document.querySelector(".reset-timer");
const timerContainer = document.querySelector(".timer-btn");
const clearJuzBtn = document.querySelector(".clear-juz");
const selectJuzBtn = document.querySelector(".select-juz");
const juzs = document.querySelectorAll('input[type = "checkbox"]');
const task = document.querySelector(".last-task");
const timerMotivation = document.querySelector(".timer-motivation-text");

let currentMotivation = 0;

let savedTime = localStorage.getItem("timer");
let countdown = savedTime ? parseInt(savedTime) : 600;

let interval = null;
let taskValue = 0;
task.textContent = "0% complete";

timeValue.textContent = countdown + "secs";
pauseTimer.remove();

function showMotivation() {
  motivations.forEach((motivation, index) => {
    motivation.style.display = index === currentMotivation ? "block" : "none";
  });
}
function rotateMotivation() {
  currentMotivation = (currentMotivation + 1) % motivations.length;
  showMotivation();
}
rotateMotivation();
setInterval(rotateMotivation, 4000);

prev.addEventListener("click", () => {
  currentMotivation =
    (currentMotivation - 1 + motivations.length) % motivations.length;
  showMotivation();
});
next.addEventListener("click", () => {
  currentMotivation = (currentMotivation + 1) % motivations.length;
  showMotivation();
});

startTimer.addEventListener("click", () => {
  function runCountDown() {
    // console.log(countdown);
    timeValue.textContent = countdown + "secs";

    if (countdown == 0) {
      alert("Time's up🎉!");
      timerMotivation.textContent = "Wow Very Good!!";
      timerMotivation.classList.add("timer-motivation-animation");
      return;
    }

    countdown--;
    localStorage.setItem("timer", countdown);
    interval = setTimeout(runCountDown, 1000);
    // timerContainer.removeChild(startTimer);
    startTimer.remove();
    timerContainer.append(pauseTimer);
  }
  runCountDown();
});

pauseTimer.addEventListener("click", () => {
  clearTimeout(interval);
  pauseTimer.remove();
  timerContainer.append(startTimer);
});
resetTimer.addEventListener("click", () => {
  clearTimeout(interval);
  localStorage.removeItem("timer");
  countdown = 600;
  timeValue.textContent = countdown + "secs";
  pauseTimer.remove();
  timerContainer.append(startTimer);
});

let savedJuzs = JSON.parse(localStorage.getItem("juzs")) || [];
savedJuzs.forEach((checked, i) => {
  if (juzs[i]) {
    juzs[i].checked = checked;
    if (checked) {
      taskValue += (1 / 30) * 100;
    }
  }
});
task.textContent = taskValue.toFixed(2) + "% complete";

clearJuzBtn.addEventListener("click", () => {
  juzs.forEach((juz) => {
    juz.checked = false;
  });
  localStorage.setItem(
    "juzs",
    JSON.stringify(Array.from(juzs).map((j) => j.checked))
  );
});

juzs.forEach((juz) => {
  juz.addEventListener("click", () => {
    const points = (1 / 30) * 100;
    if (juz.checked == true) {
      taskValue += points;
    } else {
      taskValue -= points;
    }
    //toFixed makes sure it doesnt give us weird decimals like 2.999999
    task.textContent = taskValue.toFixed(2) + "% complete";

    localStorage.setItem(
      "juzs",
      JSON.stringify(Array.from(juzs).map((j) => j.checked))
    );
  });
});

selectJuzBtn.addEventListener("click", () => {
  juzs.forEach((juz) => {
    juz.checked = true;
  });
  localStorage.setItem(
    "juzs",
    JSON.stringify(Array.from(juzs).map((j) => j.checked))
  );
});

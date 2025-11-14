// 🗓 Updated class schedule
const schedule = [
  { id: "class1", subject: "Compiler Construction", duration: 10 },
  { id: "class2", subject: "Flexi", duration: 8 },
  { id: "class3", subject: "Computer Networks", duration: 6 }
];

let currentClass = 0;
let timeLeft = schedule[0].duration;
const timerElement = document.getElementById("timer");

function startCountdown() {
  const timer = setInterval(() => {
    timerElement.textContent = timeLeft;
    timerElement.classList.add("animate");

    // Small visual bounce effect
    setTimeout(() => timerElement.classList.remove("animate"), 200);

    timeLeft--;

    if (timeLeft < 0) {
      clearInterval(timer);
      endClass();
    }
  }, 1000);
}

function startClass() {
  if (currentClass >= schedule.length) {
    timerElement.textContent = "All Classes Completed!";
    return;
  }

  const current = schedule[currentClass];
  const row = document.getElementById(current.id);

  // Update row styles
  row.querySelector(".status").textContent = "In Progress";
  row.querySelector(".status").className = "status active";
  row.classList.add("active-row");

  timeLeft = current.duration;
  startCountdown();
}

function endClass() {
  const current = schedule[currentClass];
  const row = document.getElementById(current.id);
  row.querySelector(".status").textContent = "Completed";
  row.querySelector(".status").className = "status completed";
  row.classList.remove("active-row");

  currentClass++;
  startClass(); // move to next class
}

// Start automatically when page loads
window.onload = () => {
  startClass();
};

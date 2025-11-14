const input = document.getElementById("numbers");
const resultBox = document.getElementById("result");
const arrayBox = document.getElementById("arrayBox");
// input to number array
function getArray() {
  let values = input.value.trim().split(/[\s,]+/); // split by space or comma
  return values.map(Number).filter(n => !isNaN(n));
}
// array
document.getElementById("showArrBtn").addEventListener("click", () => {
  let arr = getArray();
  arrayBox.textContent = arr.length ? "Array: " + arr.join(", ") : "Please enter numbers!";
  resultBox.textContent = "";
});
// minimum
document.getElementById("findMinBtn").addEventListener("click", () => {
  let arr = getArray();
  if (arr.length) {
    resultBox.textContent = "Minimum = " + Math.min(...arr);
  } else {
    resultBox.textContent = "Please enter numbers!";
  }
});
// maximum
document.getElementById("findMaxBtn").addEventListener("click", () => {
  let arr = getArray();
  if (arr.length) {
    resultBox.textContent = "Maximum = " + Math.max(...arr);
  } else {
    resultBox.textContent = "Please enter numbers!";
  }
});

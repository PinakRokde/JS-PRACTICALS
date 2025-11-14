const input = document.getElementById("numInput");
const reverseBtn = document.getElementById("reverseBtn");
const checkBtn = document.getElementById("checkBtn");
const steps = document.getElementById("steps");
const result = document.getElementById("result");

reverseBtn.onclick = function () {
  let num = input.value;
  if (num === "") {
    result.textContent = "⚠️ Enter a number first!";
    return;
  }
  let rev = num.split("").reverse().join("");
  steps.textContent = "Reversed: " + rev;
  result.textContent = "✅ Reversed successfully!";
};

checkBtn.onclick = function () {
  let num = input.value;
  if (num === "") {
    result.textContent = "⚠️ Enter a number first!";
    return;
  }
  let rev = num.split("").reverse().join("");
  steps.textContent = "Original: " + num + " | Reversed: " + rev;
  if (num === rev) {
    result.textContent = "🎉 Palindrome!";
  } else {
    result.textContent = "❌ Not a palindrome!";
  }
};

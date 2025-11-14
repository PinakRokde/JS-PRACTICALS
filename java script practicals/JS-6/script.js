// Function to reverse a string
function reverseString() {
  let str = document.getElementById("inputString").value;
  if (str.trim() === "") {
    document.getElementById("result").innerText = "⚠️ Please enter a string!";
    return;
  }
  let reversed = str.split('').reverse().join('');
  document.getElementById("result").innerText = reversed;
}

// Function to reset string input
function resetString() {
  document.getElementById("inputString").value = "";
  document.getElementById("result").innerText = "";
}

// Function to count vowels in a paragraph
function countVowels() {
  let paragraph = document.getElementById("paragraph").value;
  if (paragraph.trim() === "") {
    document.getElementById("vowelCount").innerText = "⚠️ Please enter a paragraph!";
    return;
  }

  let count = 0;
  let vowels = ['a', 'e', 'i', 'o', 'u'];

  for (let char of paragraph.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  document.getElementById("vowelCount").innerText = count;
}

// Function to reset paragraph input
function resetVowels() {
  document.getElementById("paragraph").value = "";
  document.getElementById("vowelCount").innerText = "";
}

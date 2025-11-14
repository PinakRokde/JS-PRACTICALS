// Populate day, month, year dropdowns
window.onload = function() {
  const daySelect = document.getElementById("day");
  const monthSelect = document.getElementById("month");
  const yearSelect = document.getElementById("year");

  for (let i = 1; i <= 31; i++) {
    let opt = document.createElement("option");
    opt.value = i;
    opt.text = i;
    daySelect.add(opt);
  }

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  months.forEach((m, index) => {
    let opt = document.createElement("option");
    opt.value = index + 1;
    opt.text = m;
    monthSelect.add(opt);
  });

  const currentYear = new Date().getFullYear();
  for (let y = currentYear; y >= 1950; y--) {
    let opt = document.createElement("option");
    opt.value = y;
    opt.text = y;
    yearSelect.add(opt);
  }
};

// Form validation
function validateForm() {
  let fname = document.getElementById("fname").value.trim();
  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();
  let repassword = document.getElementById("repassword").value.trim();
  let terms = document.getElementById("terms").checked;

  if (fname === "" || username === "" || password === "" || repassword === "") {
    alert("⚠️ Please fill all mandatory fields!");
    return false;
  }
  if (password.length < 6) {
    alert("Password must be at least 6 characters long!");
    return false;
  }
  if (password !== repassword) {
    alert("Passwords do not match!");
    return false;
  }
  if (!terms) {
    alert("Please agree to the terms & conditions!");
    return false;
  }
  alert("✅ Form submitted successfully!");
  return true;
}

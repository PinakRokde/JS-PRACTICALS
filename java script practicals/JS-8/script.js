function validateForm() {
  let name = document.getElementById("name").value.trim();
  let contact = document.getElementById("contact").value.trim();
  let gender = document.querySelector('input[name="gender"]:checked');
  let eyeColor = document.getElementById("eyeColor").value;
  let ability = document.getElementById("ability").value.trim();
  let address = document.getElementById("address").value.trim();
  let payment = document.querySelector('input[name="payment"]:checked');

  // Validation checks
  if (name === "") {
    alert("⚠️ Please enter your name.");
    return false;
  }

  if (contact === "" || !/^[0-9]{10}$/.test(contact)) {
    alert("⚠️ Please enter a valid 10-digit contact number.");
    return false;
  }

  if (!gender) {
    alert("⚠️ Please select your gender.");
    return false;
  }

  if (eyeColor === "") {
    alert("⚠️ Please select your eye color.");
    return false;
  }

  if (ability === "") {
    alert("⚠️ Please describe your athletic ability.");
    return false;
  }

  if (address === "") {
    alert("⚠️ Please enter your address.");
    return false;
  }

  if (!payment) {
    alert("⚠️ Please select a payment mode (Online or Offline).");
    return false;
  }

  // Example event usage
  alert("✅ Gym Admission Form submitted successfully!");
  return true;
}

const passwordInput = document.getElementById("password");

const rStrength = document.getElementById("r-strength");
const rName = document.getElementById("r-name");
const rLength = document.getElementById("r-length");
const rNumber = document.getElementById("r-number");

passwordInput.addEventListener("input", () => {
  const value = passwordInput.value;

  // طول
  rLength.classList.toggle("valid", value.length >= 8);

  // عدد یا سمبل
  rNumber.classList.toggle("valid", /[0-9!@#$%^&*]/.test(value));

  // خالی نبودن
  rName.classList.toggle("valid", value.length > 0);

  // Strength
if (value.length >= 8 && /[0-9!@#$%^&*]/.test(value)) {
  rStrength.textContent = "Password Strength: Weak";
  rStrength.classList.add("valid");
} else {
  rStrength.textContent = "Password Strength: Weak";
  rStrength.classList.remove("valid");
}
});
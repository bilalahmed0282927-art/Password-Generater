const result = document.getElementById("result");
const lengthEl = document.getElementById("length");
const upperEl = document.getElementById("upper");
const lowerEl = document.getElementById("lower");
const numberEl = document.getElementById("number");
const symbolEl = document.getElementById("symbol");
const generateBtn = document.getElementById("generate");
const copyBtn = document.getElementById("copy");

const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+{}[]<>?";

function generatePassword() {
  let chars = "";
  let password = "";

  if (upperEl.checked) chars += upperChars;
  if (lowerEl.checked) chars += lowerChars;
  if (numberEl.checked) chars += numberChars;
  if (symbolEl.checked) chars += symbolChars;

  if (chars === "") {
    alert("Please select at least one option!");
    return;
  }

  for (let i = 0; i < lengthEl.value; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  result.value = password;
}

generateBtn.addEventListener("click", generatePassword);

copyBtn.addEventListener("click", () => {
  if (result.value === "") return;
  navigator.clipboard.writeText(result.value);
  copyBtn.innerText = "Copied!";
  setTimeout(() => copyBtn.innerText = "Copy", 1500);
});

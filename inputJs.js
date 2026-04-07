function isInputPalindrome(str) {
  const cleanedstr = str.toLowerCase().split(" ").join("");
  console.log("cleaned", cleanedstr);
  const reversed = cleanedstr.split("").reverse().join("");
  console.log("reversed", reversed);
  return cleanedstr === reversed;
}

function checkPalindrome() {
  const input = document.getElementById("palInput").value;
  const result = isInputPalindrome(input);
  document.getElementById("palResult").innerHTML =
    `Input: "${input}" -> Output: ${result ? "true" : "false"}`;
}

function generateFib(n) {
  // base case
  if (n === 0) return 0;
  if (n === 1) return 1;

  // recursive case
  return generateFib(n - 1) + generateFib(n - 2);
}
function getInputFib() {
  const term = document.getElementById("fibInput").value;
  const result = [];
  for (let i = 0; i < term; i++) {
    result.push(generateFib(i));
  }
  document.getElementById("fibresult").innerHTML = `Input: ${term} : Output: ${result.join(", ")}  `;
}

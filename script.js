// Two checkPalindrome
function isPalindrome(str) {
  const cleanText = str.toLowerCase().split(" ").join("");
  const reverse = cleanText.split("").reverse().join("");
  return cleanText === reverse;
}

const testCase = [
  "madam",
  "Racecar",
  "hello",
  "A man a plan a canal Panama",
  "OpenAI",
];

testCase.forEach((test) => {
  console.log(`Input: ${test} -> Output: ${isPalindrome(test)}`);
});

// to get fibonacci

function fibonacci(n) {
  // base case
  if (n === 0) return 0;
  if (n === 1) return 1;

  // recursive case
  return fibonacci(n - 1) + fibonacci(n - 2);
}

function getFibonacci(term) {
  let result = [];
  for (let i = 0; i < term; i++) {
    result.push(fibonacci(i));
  }
  console.log(`input ${term} : Output: ${result.join(", ")}`);
}

getFibonacci(1);
getFibonacci(2);
getFibonacci(5);
getFibonacci(7);
getFibonacci(10);

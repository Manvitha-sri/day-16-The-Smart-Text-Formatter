// 1️⃣ Title Case Function
const toTitleCase = (text) => {
  return text
    .trim()
    .toLowerCase()
    .split(" ")
    .filter(word => word !== "")
    .map(word =>
      word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");
};


// 2️⃣ Count Vowels Function
const countVowels = (text) => {
  const vowels = "aeiouAEIOU";
  let count = 0;

  for (let char of text) {
    if (vowels.includes(char)) {
      count++;
    }
  }

  return count;
};


// 3️⃣ Secret Message Generator
const secretMessage = (text) => {
  const wordsToHide = ["bad", "secret", "hide"];
  let result = text;

  wordsToHide.forEach(word => {
    const regex = new RegExp(word, "gi");
    result = result.replace(regex, "***");
  });

  return result;
};


// 🎯 Button Functions
function formatTitle() {
  const text = document.getElementById("inputText").value;
  document.getElementById("output").innerText =
    "Title Case:\n" + toTitleCase(text);
}

function countVowel() {
  const text = document.getElementById("inputText").value;
  document.getElementById("output").innerText =
    "Vowel Count: " + countVowels(text);
}

function generateSecret() {
  const text = document.getElementById("inputText").value;
  document.getElementById("output").innerText =
    "Secret Message:\n" + secretMessage(text);
}

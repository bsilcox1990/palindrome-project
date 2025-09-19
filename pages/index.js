const palindromeInput = document.querySelector(".palindrome__input");
const paldindromeButton = document.querySelector(".palindrome__button");
const resultText = document.querySelector(".palindrome__result");

function checkPalindrome() {
  const word = palindromeInput.value;
  const wordReverse = word.split("").reverse().join("");
  if (word === wordReverse) {
    resultText.textContent = `"${word}" is a palindrome`;
    resultText.style.color = "green";
  } else {
    resultText.textContent = `"${word}" is not a palindrome`;
    resultText.style.color = "red";
  }
}

paldindromeButton.addEventListener("click", checkPalindrome);

palindromeInput.addEventListener("keydown", (evt) => {
  if (evt.key === "Enter") {
    checkPalindrome();
  }
});

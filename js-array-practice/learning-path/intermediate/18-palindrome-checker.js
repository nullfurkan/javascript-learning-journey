function learning() {
  let word = "kayak";

  let reversed = word.split("").reverse().join("");

  if (word === reversed) {
    console.log("                             Palindrome ✅");
  } else {
    console.log("Not palindrome ❌");
  }
  function isPalindrome(word) {
    let reversed = word.split("").reverse().join("");
    return word === reversed;
  }

  console.log(isPalindrome("kayak")); // true
  console.log(isPalindrome("hello")); // false

  function cleanSentence(sentence) {
    return sentence.toLowerCase().replace(/[^a-z0-9]/g, "");
  }
  console.log(cleanSentence("Hello world!"));

  let sentence = "A man a plan a canal Panama";

  let clean = cleanSentence(sentence);
  let reversedd = clean.split("").reverse().join("");

  console.log(clean === reversedd); // true ✅

  function isPalindrome(word) {
    for (let i = 0; i < word.length / 2; i++) {
      if (word[i] !== word[word.length - 1 - i]) {
        return false;
      }
    }
    return true;
  }

  console.log(isPalindrome("kayak"));
}

function question20_1() {
  console.log(`                               QUESTION — 20-1

Write a function checkPalindrome(word)
Print if the word is a palindrome or not.

`);
  function checkPalindrome(word) {
    let rev = word.split("").reverse().join("");
    console.log(word === rev);
  }
  checkPalindrome("level");
}
question20_1();

function question20_2() {
  console.log(`                               QUESTION — 20-2

Write a function that takes a sentence,
removes spaces & special characters and checks if it is a palindrome.

`);
  function checkPalindromesentence(sentence) {
    function clnSentence(sentence)
    {
        return sentence.toLowerCase().replace(/[^a-z0-9]/g, "");
    }
    let clean= clnSentence(sentence);
    let rev = clean.split("").reverse().join("");
    console.log(clean === rev);
  }
  checkPalindromesentence("ala!");
}
question20_2();

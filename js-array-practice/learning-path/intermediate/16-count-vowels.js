function question18_1()
{
console.log(`           QUESTION — 18

Finding out how many vowels are in a word.
a, e, i, o, u (In English, y is also sometimes considered a vowel, but we don't.)
One word: "hello"
`);
const word = "var olan sesli harfler şunlardır";
let vowels = ["a","e","i","o","u"];
let count =0;
let exitingvowels= [];
for(const char of word.toLowerCase())
{
    if(vowels.includes(char))
    {
        if(!exitingvowels.includes(char))
        {
            exitingvowels.push(char);
        }
        count++;
    }
}
console.log(`
There are ${count} vowels
The existing vowels are: [${exitingvowels.map(v=> `"${v}"`).join(",")}]`);

}question18_1();

function question18_2()
{
console.log(`           QUESTION — 18-2

Task 1:
Write a function that returns how many vowels exist in the entire sentence.
Task 2:
return also number of words inside the sentence
Task 3:
Write average with 2 decimals.
`);
function countvowels(sentence)
{
let vowels = ["a","e","i","o","u"];
let count =0;
let exitingvowels= [];

let words= sentence.trim().split(/\s+/);
let wordCount= words.length;

for(const char of sentence.toLowerCase())
{
    if(vowels.includes(char))
    {
        if(!exitingvowels.includes(char))
        {
            exitingvowels.push(char);
        }
        count++;
    }
}

let average =(count/wordCount).toFixed(2);

console.log(`
Sentence: ${sentence}
Total vowels: ${count}
Exitting vowels: [${exitingvowels.map(u=> `"${u}"`).join(",")}]
Total words: ${wordCount}
Average vowels per word: ${average}`);
}
countvowels("var olan sesli harfler şunlardır")

}question18_2();
function question19_1()
{
console.log(`           QUESTION — 19-1

Write a function that takes a word, reverses it and logs it to console.
`);
function king(str)
{
    reversed ="";
    for (let i = str.length -1; i>=0; i--)
    {
        reversed +=str[i];
    }
    return reversed;
}
console.log(king("coding"));

}question19_1();

function question19_2()
{
console.log(`           QUESTION — 19-2

Reverse the ORDER of words in the sentence (not letters).
I am learning JavaScript
`);
function wordboom(str)
{
    return str.split(" ").reverse(" ").join(" ");
}
console.log(wordboom("I am learning JavaScript"));

}question19_2();

function question19_3()
{
console.log(`           QUESTION — 19-3

Write a function that reverses the sentence and also prints total character count (without spaces).
Input: hello world I am learning javascript
`);
function highlevel(str)
{
    reversedd ="";
    let Count = str.replaceAll(" ","").length;
    for(let i = str.length -1; i>=0; i--)
    {
        reversedd +=str[i];
    }
    return console.log("Output:",reversedd," Character count:",Count);
}
highlevel("hello world I am learning javascript");

}question19_3();
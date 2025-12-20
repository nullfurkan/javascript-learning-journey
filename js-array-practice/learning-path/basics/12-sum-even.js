function question14_1()
{
console.log(`                           QUESTION 14-1
Create an array of numbers
Use forEach to loop through the array
Check if each number is odd (num % 2 !== 0)
If the number is odd, add it to total
Print each odd number while iterating
At the end, print the final sum

Answer:
`);
let numbers = [3,8,11,4,7,18,15];
let oddnum= [];
let evennum= [];
let oddtotal =0;
let eventotal =0;
numbers.forEach(num => {
    if(num % 2 !==0)
    {
        oddtotal += num;
        oddnum.push(num);
    }
    else
    {
        eventotal += num;
        evennum.push(num);
    }
});
console.log("Odd numbers :", oddnum.sort((a,b) => a-b).toString() , "\nTotal numbers :" , oddtotal);
console.log("Even numbers :", evennum.sort((a,b) => a-b).toString() , "\nTotal numbers :" , eventotal);

    
}question14_1();
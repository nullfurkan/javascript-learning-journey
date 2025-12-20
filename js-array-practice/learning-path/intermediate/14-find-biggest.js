function question16_1()
{
console.log(`           QUESTION — 16- Find the Biggest Number in Different Ways

Task 1 — Find the biggest using a for loop
Task 2 — Find the biggest using reduce
Task 5 — Find the position of the biggest number
Task 4 — Find index of the biggest number
Task 5 — Find the position of the biggest number
Task 5 — Find the position of the biggest number
let numbers = [12, 5, 27, 89, 41, 3, 99, 18];

`);
let numbers = [12, 5, 27, 89, 41, 3, 99, 18];

let max = numbers[0];
let biggestIndex = 0;
let biggestPos = 1;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > max) {
        max = numbers[i];
        biggestIndex = i;
        biggestPos = i + 1;
    }
}
console.log(
    "largest number:", max,
    "| Odd/Even:", max % 2 ? "Tek" : "Çift",
    "| index:", biggestIndex,
    "| order:", biggestPos
);

let biggestnum = numbers.reduce((acc,val,index) => {
    if(val> acc.max)
    {
        return {max:val, ind:index, poss: index+1};
    }
    return acc;
}, {max: -Infinity, ind:0, poss:null});
console.log(
    "largest number:", biggestnum.max,
    "| Odd/Even:", biggestnum.max % 2 ? "Tek" : "Çift",
    "| index:", biggestnum.ind,
    "| order:", biggestnum.poss
);

let biggestmax= Math.max(...numbers);
let bigind = numbers.indexOf(biggestmax);
let bigpos = numbers.indexOf(biggestmax)+1;  // I used this method for for
console.log(
    "largest number:", biggestmax,
    "| Odd/Even:", biggestmax % 2 ? "Tek" : "Çift",
    "| index:", bigind,
    "| order:", bigpos
);

}question16_1();


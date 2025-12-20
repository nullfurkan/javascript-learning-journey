function question17_1()
{
console.log(`           QUESTION — 17

find smallest score
find index of smallest
increase smallest by +10
let scores = [55, 82, 19, 99, 41, 37];
`);
let scores = [55, 82, 19, 99, 41, 37];
let smallest = scores[0];
let smallindex= 0;
let smallorder=0;
for(let i = 0; i< scores.length; i++)
{
    if(scores[i] < smallest)
    {
        smallest = scores[i];
        smallindex = i;
        smallorder = i+1;
    }
}
scores.splice(smallindex,1,smallest+10);
console.log(
    "largest number:", smallest,
    "| Odd/Even:", smallest % 2 ? "Tek" : "Çift",
    "| index:", smallindex,
    "| order:", smallorder,
    "\nincrease smallest by +10:",scores);

}question17_1();


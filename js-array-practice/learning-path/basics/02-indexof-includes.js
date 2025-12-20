function question3()
{
console.log(`                           QUESTION3

initial array: ["Ankara", "İzmir", "Bursa", "Adana"]`);
    let cities = ["Ankara", "İzmir", "Bursa", "Adana"];
    
console.log(`(Check if "Bursa" exists in the array using includes)
${cities.includes("Bursa") ? "Yes" : "No"}`);

console.log(`(Find the index of "Adana" using indexOf)
${cities.indexOf("Adana")}.index`);

console.log(`(Check if "İstanbul" exists using includes)
${cities.includes("İstanbul") ? "Yes" : "No"}`);
}question3();

function question4()
{
console.log(`                           QUESTION4-1

initial array: [3, 6, 9, 12, 15]`);
let nums = [3, 6, 9, 12, 15];
    
console.log(`(If 9 exists, print "Nine found")
${nums.includes(9) ? "Nine found" : "Nine Not found"}`);

console.log(`(If 7 does NOT exist, print "Seven not found")
${nums.includes(7) ? "Seven found" : "Seven Not found"}`);

console.log(`(Find and print the index of 12)
${nums.indexOf(12)}.index`);
}question4();

function question4_2()
{
console.log(`                           QUESTION4-2
(Check if the array includes "Ayşe")
(If yes, find its index)
(Replace "Ayşe" with "Aysel")

initial array: ["Ali", "Veli", "Ayşe", "Fatma"]
`);
let names = ["Ali", "Veli", "Ayşe", "Fatma"];

if(names.includes("Ayşe"))
{
    let index = names.indexOf("Ayşe");
    names[index]= "Aysel";
    console.log(`${names}`)
}

}question4_2();
function question4_3()
{
console.log(`                           QUESTION4-3
(Find the index of 12)
(Find the index of 99)
(If 99 is not found, print "Not Found")

initial array: [3, 7, 12, 24, 36]
`);
let numbers = [3, 7, 12, 24, 36];
if(numbers.includes(12))
{
    twelveindex= numbers.indexOf(12);
    console.log(`index of 12 : ${twelveindex}`);
}
else
{
    console.log("index of 12 Not Found")
}
if(numbers.includes(99))
{
    ninetynine= numbers.indexOf(99);
    console.log(`index of 99 : ${ninetynine}`);
}
else
{
    console.log("index of 99 Not Found")
}

}question4_3();

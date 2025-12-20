const arr = [15, 25, 35];
const [x, y] = arr;
console.log(x,y); //15 25

const names = ["Ali", "Veli", "Ayşe", "Fatma"];
const [, , ucuncu] = names;
console.log(ucuncu); // Ayşe

const arr1 = [10, 20];
const [q,w,e="Boş"] = arr1;
console.log(q,w,e);

let r=5;
let t=9;
[r,t]=[t,r];
console.log(r,t);

const product = {
    title: "Telefon",
    price: 15000
};
const {title,price} = product
console.log(title,price);

const car ={
    brand: "Bmw",
    model: "i5",
    segment: "expensive",
    year: 2023
};
const {brand,year,model,segment} = car;
console.log(brand,year,model,segment);

const person = {
    namee: "Furkan",
    age: 22
};
const {namee,age,city="Bilinmiyor"} = person;
console.log(namee,age,city);

const userInfo ={
    info:{
        address:{
            cityy: "Ankara",
            zip:6000
        }
    }
};
const {info:{address: {cityy,zip}}}=userInfo;
console.log(cityy,zip);

function getData() {
    return ["OK", 200];
}
const [statuss,code] = getData();
console.log(statuss,code);

function login({username, password}) {

    console.log(username, password);
}
login({ username: "admin", password: "1234" });

const people = [
    { name: "Ayşe", age: 20 },
    { name: "Mehmet", age: 30 }
];
const [{name:firstName}, {age: secondAge}]=people;
console.log(firstName,secondAge);

const student = {
    name: "Ece",
    scores: [90, 80, 70]
};
const {name:usrname, scores: [firstscore,secondscore]}= student;
console.log(usrname,firstscore,secondscore);

const numbers =[1,2,3,4,5];
const [first,...theRest] = numbers;
console.log(first,theRest);

const data = {
    id: 10,
    name: "Laptop",
    price: 5000
};
const {id:dataid, ...thr} =data;
console.log(dataid, thr);

const response = {
    status: "ok",
    data: {
      userId: 3,
      token: "xyz",
      plan: "pro"
    }
};
const {data:{token:tkn,plan:path}}=response;
console.log(dataid,path);

const map = {
    coords: {
      location: {
        lat: 40,
        lng: 29
      }
    }
};
const {coords:{location:{lng: lngvalue}}} = map;
console.log(lngvalue);

const arrx = [
    1,
    { name: "Ali", age: 25 },
    { name: "Veli", age: 30 }
];
const [firsted,{name:secondName},{age:secAge}]=arrx
console.log(first,secondName,secAge);

const arry=[];
const[o=1,p=2]=arry;
console.log(o,p);

function getValues() {
    return [99, 88, 77];
}
const [,,k]=getValues();
console.log(k);

const n = [1, 2];
const m = [3, 4, 5];

const merged = [...n,...m];
const [firstPiece, secondPiece] = merged;
console.log(merged);
console.log(firstPiece,secondPiece);
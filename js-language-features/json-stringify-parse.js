// Object → JSON string
let user = {
    name: "Furkan",
    age: 22
  };
  
  let json = JSON.stringify(user);
  console.log(json);
  console.log(JSON.stringify(user));
  
  // JSON string → Object
  let obj = JSON.parse(json);
  console.log(obj.name, obj.age);
  
  // Başka bir object örneği
  let objec = { city: "Istanbul", code: 34 };
  console.log(JSON.stringify(objec));
  
  // String halde JSON parse etme
  let str = '{"product":"Kalem","price":25}';
  let rotate = JSON.parse(str);
  console.log(rotate.product, rotate.price);
  
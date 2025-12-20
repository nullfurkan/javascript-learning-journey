let ingredients = [];

function addItem(item) {
  ingredients.push(item);
  console.log(item + " added to the grocery list.");
}

function removeItem(item) {
  let index = ingredients.indexOf(item);

  if (index !== -1) {
    ingredients.splice(index, 1);
    console.log(item + " removed from the grocery list.");
  } else {
    console.log(item + " is not in the grocery list.");
  }
}

function viewList() {
  if (ingredients.length === 0) {
    console.log("The grocery list is empty.");
    return;
  }

  console.log("Grocery List:");

  ingredients.forEach((item, index) => {
    console.log((index + 1) + ". " + item);
  });
}

viewList();
addItem("Milk");
addItem("Bread");
addItem("Eggs");
viewList();
removeItem("Bread");
viewList();
removeItem("Cheese");

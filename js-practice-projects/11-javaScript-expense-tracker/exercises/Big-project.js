function addExpense(expen, pr, cate) {
  const id = expenses.length > 0 ? expenses[expenses.length - 1].id + 1 : 1;
  expenses.push({
    id: id,
    name: expen,
    price: Number(pr) || 0,
    category: cate || "General",
  });
}
function list() {
  let listBody = expenses
    .map(
      (e) =>
        `${e.id} -- ${e.name[0].toUpperCase() + e.name.slice(1)} - ${
          e.price
        }$ - ${e.category[0].toUpperCase() + e.category.slice(1)}`
    )
    .join("\n");
  alert(listTitle + listBody);
}
function getHighestExpense() {
    if(expenses.length ===0)
    {
        alert("No expenses found");
        return;
    }
  let max = expenses[0];
  for (let e of expenses) {
    if (e.price > max.price) max = e;
  }
  alert(
    `Highest Expense\n${listTitle}${max.id} - ${
      max.name[0].toUpperCase() + max.name.slice(1)
    } - ${max.price}$ - ${
      max.category[0].toUpperCase() + max.category.slice(1)
    }`
  );
}
function getExpensesAbove(amount) {
  let amountFilter = expenses
    .filter((e) => e.price > amount)
    .map(
      (e) =>
        `${e.id} -- ${e.name[0].toUpperCase() + e.name.slice(1)} - ${
          e.price
        }$ - ${e.category[0].toUpperCase() + e.category.slice(1)}`
    )
    .join("\n");
  alert(listTitle + amountFilter);
}
function getNumberFromPrompt(message) {
  let value = "";

  while (true) {
    value = prompt(message);
    if (value === null) return null;
    value = value.trim();
    if (!value || isNaN(value)) continue;
    return Number(value);
  }
}

const listTitle = "\nEXPENSES\nID - NAME - PRICE - CATEGORY\n";
var expenses = [
  { id: 1, name: "Rent", price: 1500, category: "housing" },
  { id: 2, name: "Groceries", price: 400, category: "food" },
];
var totalBudget = 0;
var totalExpenses =
  expenses.length > 0 ? expenses.reduce((acc, exp) => acc + exp.price, 0) : 0;
var remainingBudget = 0;
do {
  var transactions = Number(
    prompt(
      `Select the action you want to perform:\n1- Enter your budget (Update)\n2- Add expense\n3- Show my expenses\n4- Remove expenses\n5- See total budget and remaining funds\n6- Exit`
    )
  );
  switch (transactions) {
    case 1:
      totalBudget = Number(prompt("Determine your budget"));
      remainingBudget = totalBudget - (expenses.length > 0 ? totalExpenses : 0);
      transactions = 7;
      continue;
    case 2:
      if (totalBudget > 0) {
        let isExpenses = "";
        while (!isExpenses || !isNaN(isExpenses)) {
          isExpenses = prompt("Product name you are spending on");
          isExpenses = isExpenses.trim().toLowerCase();
        }
        let isPrice = "";
        while (true) {
          isPrice = prompt("The price of the item you are spending on");
          if (isPrice === null) break;
          isPrice = isPrice.trim();
          if (!isPrice || isNaN(isPrice)) continue;
          isPrice = Number(isPrice);
          break;
        }
        if (isPrice > totalBudget || isPrice > remainingBudget) {
          alert(
            `This product is beyond your budget.\nAmount desired to be spent: ${isPrice}$\nYour Spending Limit: ${remainingBudget}$`
          );
          transactions = 7;
          break;
        } else {
          let isCategory = "";
          while (!isCategory || !isNaN(isCategory)) {
            isCategory = prompt(
              "The category of the product you spend on (food, housing,..."
            );
            isCategory = isCategory.trim().toLowerCase();
          }
          addExpense(isExpenses, isPrice, isCategory);
          totalExpenses =
            expenses.length > 0
              ? expenses.reduce((acc, e) => acc + Number(e.price || 0), 0)
              : 0;
        }
      } else {
        alert("First enter your budget");
      }
      transactions = 7;
      continue;
    case 3:
      if (expenses.length > 0) {
        list();

        while (true) {
          let approval = getNumberFromPrompt(
            "Would you like to sort by category? (Yes 1 / No 0)"
          );
          if (approval > 0) {
            let uniqueCategory = [];
            expenses.forEach((e) => {
              if (!uniqueCategory.includes(e.category)) {
                uniqueCategory.push(e.category);
              }
            });
            let catego = prompt(
              uniqueCategory
                .map((u, index) => `${index + 1}) ${u}`)
                .join("\n") +
                `\n${uniqueCategory.length + 1}) Show highest expense\n${
                  uniqueCategory.length + 2
                }) Show expenses above the set price\n\nmake your choice:`
            );
            if (catego === null) break;
            catego = catego.trim();
            if (!catego || isNaN(catego)) continue;
            catego = Number(catego);
            if (catego < 1 || catego > uniqueCategory.length + 2) {
              alert("Invalid number");
              continue;
            } else if (catego === uniqueCategory.length + 1) {
              getHighestExpense();
            } else if (catego === uniqueCategory.length + 2) {
              let setPrice = getNumberFromPrompt("Set Price");
              getExpensesAbove(setPrice);
            } else {
              let selectedCategory = uniqueCategory[catego - 1];
              let showcategory = expenses
                .filter((e) => e.category === selectedCategory)
                .map((e) => `${e.name} - ${e.price}$ - ${e.category}`)
                .join("\n");
              alert(`Sort by "${selectedCategory}" category \n${showcategory}`);
            }
          }
          break;
        }
      } else {
        alert("Expenses list is empty");
      }
      transactions = 7;
      continue;
    case 4:
      if (expenses.length > 0) {
        list();
        let ind = "";
        while (true) {
          ind = prompt("Enter the number of the Expense you want to remove:");
          if (ind === null) break;
          ind = ind.trim();
          if (!ind || isNaN(ind)) continue;
          ind = Number(ind);
          if (ind < 1 || ind > expenses.length) {
            alert("Invalid number");
            continue;
          } else {
            expenses.splice(ind - 1, 1);
            totalExpenses =
              expenses.length > 0
                ? expenses.reduce((acc, e) => acc + e.price, 0)
                : 0;
            if (expenses.length > 0) {
              alert("The expense was removed.");
              list();
            } else {
              alert("The expense was removed.");
            }
          }
          break;
        }
      } else {
        alert("Expense List is empty. There are no expenses to remove.");
      }
      transactions = 7;
    case 5:
      remainingBudget = totalBudget - (expenses.length > 0 ? totalExpenses : 0);
      alert(
        `Total Budget: +${totalBudget}$\nTotal Expenses: -${
          expenses.length > 0 ? totalExpenses : 0
        }$\nRemaining Budget: ${Number(remainingBudget)}$`
      );
      transactions = 7;
      continue;
    case 6:
      break;
    default:
      alert("Please enter a number between 1 and 6");
      break;
  }
} while (transactions < 1 || transactions > 6 || isNaN(transactions));


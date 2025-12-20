const numbers = [-5, 3, 0, 7, -2, 10];
const positives = numbers.filter((x) => (x > 0 ? true : false));
console.log(positives);

setTimeout(() => {
  let userscore = prompt("Enter the Exam score");

  const examControl = (score) => {
    const noteStatus =
      score > 100 || score < 0
        ? "Please enter a score between 0 and 100"
        : score === null
        ? "you canceled"
        : score === ""
        ? "You entered a null value"
        : score >= 50
        ? "Passed"
        : score < 50
        ? "Failed"
        : "you did not enter a note";
    return noteStatus;
  };
  alert(examControl(userscore));

  let userAge = prompt("Enter your Age");

  const ageControl = (Age) => {
    const AgeStatus =
      Age > 70 || Age < 0
        ? "Please enter an age between 0 and 70."
        : Age === null
        ? "you canceled"
        : Age === ""
        ? "You entered a null value"
        : Age >= 18
        ? "You can log in"
        : Age < 18
        ? "No entry allowed"
        : "Please enter your age.";
    return AgeStatus;
  };
  alert(ageControl(userAge));
}, 1000);

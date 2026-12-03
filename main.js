// console.log("You can scan the menu on table");
// console.log("you can ask waiters about any of our foods");
// console.log("if you don't like our food you can replace the dish");

// fullName = "Ahmed"
// console.log("You can scan the menu on table");
// console.log("you can ask waiters about any of our foods");
// console.log("if you don't like our food you can replace the dish");

// anotherCustomer ="Sara"

// console.log("You can scan the menu on table");
// console.log("you can ask waiters about any of our foods");
// console.log("if you don't like our food you can replace the dish");

function instructions() {
  console.log("You can scan the menu on table");
  console.log("you can ask waiters about any of our foods");
  console.log("if you don't like our food you can replace the dish");
}

// instructions();
// instructions();
// instructions();
// instructions();
// instructions();
// instructions();

function sayWelcome() {
  console.log("Welcome abroad");
}

// sayWelcome();
// sayWelcome();
// sayWelcome();
// sayWelcome();

function WelcomeNewEmployee(fullName) {
  console.log("Hello " + fullName);
}

// WelcomeNewEmployee("Ahmed Amer");
// WelcomeNewEmployee("Sara Ahmed");

function printLine() {
  console.log("----------------------------------");
}

// printLine();
// console.log("End of program");

// function lateMessage(name) {

//   console.log(`don't be late again ${name}`);

// }

// let lateStudent = "Ali";
// lateMessage(lateStudent);
// lateMessage("Ahmed");

// function selsiusToFehrenhite(selsuis) {
//   return (selsuis * 9) / 5 + 32;
// }

// let FTemp = selsiusToFehrenhite(30);
// FTemp += 10;
// console.log(FTemp);

function isEven(number) {
  return number % 2 === 0;
}

// function addFive(num) {

//   return num + 5;
// }

// let num1 = 76;

// // isEven(num1) // isEven(76)
// if (isEven(num1)) {
//   console.log("Bravo");
// } else {
//   console.log("Wrong answer: try again!");
// }

function printEvaluation(mark) {
  if (mark > 85) {
    console.log("excellent");
  } else if (mark >= 70) {
    console.log("good");
  } else if (mark >= 60) {
    console.log("Pass");
  } else {
    console.log("Failed");
  }
}

printEvaluation(80);
printEvaluation(60);

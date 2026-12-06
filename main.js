// let mark1 = 60;
// let mark2 = 80;
// let mark3 = 70;
// let mark4 = 90;
// let mark5 = 85;

// let marks = [60, 80, 70, 90, 85];

//let newCustomer = "Ahmed";

function instructions() {
  console.log("you can scan the QR code to see menu");
  console.log("you can ask our waiters about any food");
  console.log("don't pay price if you don't like the food");
  console.log("you can request replacment of any dish you don't like");
}

// instructions(); // calling function -- invoke function
// instructions();
// instructions();
// instructions();
// instructions();
// instructions();
// instructions();

// console.log("new customer comes");

// console.log("End of program");

function sayHello(employeeName) {
  console.log("Hello " + employeeName);
}

// sayHello("Ahmed");
// printLine();
// sayHello("omar");
// printLine(); //hoisting

// function printLine() {
//   console.log(
//     "--------------------------------------------------------------------------------------------------------------",
//   );
// }

// function lateMessage(name) {
//   console.log("don't be late again " + name);
// }

// // console.log("Ahmed said \"speak loader\" ")
// lateMessage("Abdullah");

// let lateStudent = "Ali";

// lateMessage(lateStudent);

// function celciusToFahrenheit(celcius) {
//   let fehrenhite = (celcius * 9) / 5 + 32;
//   return fehrenhite;
// }

// let tempInFehrenhite = celciusToFahrenheit(40);

// if (tempInFehrenhite > 90) {
//   console.log("The weather is so hot");
// } else {
//   console.log("The weather is ok");
// }

// function getEight() {
//   return 5 + 3;
// }

// let newNumber = getEight();

// console.log(newNumber / 2);

function isEven(number) {
  return number % 2 === 0;
}

// let number1 = 15;

// let result = isEven(number1);

// console.log(result);
// console.log(isEven(number1));

// console.log(isEven(29));

// function studentGrade(mark) {}

// console.log(studentGrade(70));

// let mark = 70;

// function gradeEvalution(mark) {
//   if (mark > 85) {
//     console.log("Excellent");
//   } else if (mark >= 70) {
//     console.log("Good");
//   } else if (mark >= 60) {
//     console.log("Pass");
//   } else {
//     console.log("fail");
//   }
// }

// gradeEvalution(87);

// function isWeekEnd(dayName) {
//   switch (dayName) {
//     case "Sunday":
//     case "Saturday":
//       return true;

//     case "Monday":
//     case "Tuseday":
//     case "Wedensday":
//     case "Thursday":
//     case "Friday":
//       return false;

//     default:
//       return "Invalide day";
//   }
// }

// let day = "ahmed";

// if (isWeekEnd(day) === true || isWeekEnd === false) {
//   console.log("you entered a true value");
// } else {
//   console.log("try to enter a valid day value");
// }

// function isWeekend(day) {
//   return day === "Saturday" || day === "Sunday";
// }

function studentEvalution(averageOfMarks) {
  if (averageOfMarks > 85) {
    return "Excellent";
  } else if (averageOfMarks >= 70) {
    return "Good";
  } else if (averageOfMarks >= 60) {
    return "Pass";
  } else {
    return "fail";
  }
}

function calculateAverage(marks) {
  let sumOfMarks = 0;

  for (let i = 0; i < marks.length; i++) {
    sumOfMarks += marks[i];
  }

  return sumOfMarks / marks.length;
}

let ahmedmarks = [100, 80, 98, 90, 90];

let ahmedAverage = calculateAverage(ahmedmarks);
let ahmedEvaluation = studentEvalution(ahmedAverage);

console.log(`your average is ${ahmedAverage}`);
console.log(`your evaluation is ${ahmedEvaluation}`);

function sumTwoNumbers(num1, num2) {
  return num1 + num2;
}

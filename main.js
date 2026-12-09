// let ahmedMarks = [70, 77, 80, 90, 100];

function calculateMarksAverage(marks) {
  let sumOfMarks = 0;
  for (let i = 0; i < marks.length; i++) {
    sumOfMarks += marks[i];
  }
  let average = sumOfMarks / marks.length;
  return average;
}

// let ahmedAverage = calculateMarksAverage(ahmedMarks);
// console.log(ahmedAverage);

function evaluateStudent(marksAverage) {
  if (marksAverage > 85) {
    return "Excellent";
  } else if (marksAverage >= 70) {
    return "Good";
  } else if (marksAverage >= 60) {
    return "Pass";
  } else {
    return "Fail";
  }
}
// let ahmedMarks = [70, 77, 80, 90, 100];

// let ahmedAverage = calculateMarksAverage(ahmedMarks);

// console.log(ahmedAverage);

// ahmedAverage = 83.4;

// let ahmedEvaluation = evaluateStudent(ahmedAverage);
// console.log(ahmedAverage);
// console.log(ahmedEvaluation); // pipe line

// function printStudentResult(studentName, studentMarks) {
//   let studentAverage = calculateMarksAverage(studentMarks);
//   let studentEvaluation = evaluateStudent(studentAverage);
//   console.log(
//     `Hello ${studentName} your average is ${studentAverage} your evaluation is ${studentEvaluation}`,
//   );
// }

// let muhammedMarks = [80, 80, 70, 76, 88];
// let studentName = "Mohamed Al Ahmed";

// printStudentResult(studentName, [60, 70, 90]); // abstraction

// function sumTwonumbers(num1, num2) {
//   return num1 + num2;
// }

// sumTwonumbers(12, 15);
// sumTwonumbers(12, 30);

function sumTwonumbers(num1, num2) {
  return num1 + num2;
}

// // const Pi =3.14;

// const sumOfTwoNumbers = (num1, num2) => {
//   return num1 + num2;
// };

// console.log(sumTwonumbers(5, 3));
// console.log(sumOfTwoNumbers(5, 3));

// sumOfTwoNumbers();
//void

// const sayHello = (name) => {
//   console.log("hello " + name);
// };

// sayHello("Mustafa");

// const sayHello = name => {
//   console.log("hello " + name);
// };

// sayHello("Ali")

// const sayHi = ()=>{
//   console.log("Hi")
// };

// const sumOfTwoNumbers = (num1, num2) =>  num1 + num2;

// const printInstructions= ()=>{

//   console.log("be Quite");
//   console.log("Work hard");
// }

// const calculateArea = (length,width) => {
//   if (width) return length*width;
//   return length*length;
// }
// const calculateArea = (length,width) =>  width ? length*width : length*length;
// const calculateArea = (length,width=length) =>  length*width ;

// console.log(calculateArea(70,60));
// console.log(calculateArea(70));

// console.log("End of program")

// let mark;

// if(mark>=60){
//   console.log("Pass");
// }else{
//   console.log("Fail");
// }
// let result;
// if(mark>=60){
//   result ="Pass";
// }else{
//   result ="Fail";
// }

// result = mark>=60 ? "Pass" : "Fail";

// const sayWelcome= (name= "Guest")=>{
//   console.log("Welcome" + ' ' + name);
// }

// sayWelcome();
// sayWelcome("Sara");

function calculateApprovedWeight(weight, x, y, z, calculateVolume) {
  let volume = calculateVolume(x, y, z);
  return volume > weight ? volume : weight;
}

const calculateSeavolume = (x, y, z) => (x * y * z) / 6000;
const calculateAirvolume = (x, y, z) => (x * y * z) / 5000;
const calculateLandvolume = (x, y, z) => (x * y * z) / 4000;

calculateApprovedWeight(60, 80, 80, 50, calculateAirvolume);

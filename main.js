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
// // sayWelcome("Sara");

// function calculateApprovedWeight(weight, x, y, z, calculateVolume) {
//   let volume = calculateVolume(x, y, z);
//   return volume > weight ? volume : weight;
// }

// const calculateSeavolume = (x, y, z) => (x * y * z) / 6000;
// const calculateAirvolume = (x, y, z) => (x * y * z) / 5000;
// const calculateLandvolume = (x, y, z) => (x * y * z) / 4000;
// let weight = 90;
// calculateApprovedWeight(90, 80, 70, 60, (x, y, z) => (x * y * z - 300) / 700);

// function printInvoiceDetails(productName, quantity, price, calculateDiscount) {
//   let total = quantity * price;
//   let discount = calculateDiscount(total);
//   let netTotal = total - discount;
//   console.log(
//     `the product name is ${productName}
//     the net total is ${netTotal}
//      the price is ${price}
//      the quantity is ${quantity}
//       the discount is ${discount}`,
//   );
// }

// printInvoiceDetails("Biscuits", 3, 500, (total) => 5);
// printInvoiceDetails("Biscuits", 3, 500, (total) => total * 0.1);
// printInvoiceDetails("Biscuits", 3, 500, (total) =>
//   total > 500 ? total * 0.2 : 0,
// );

// let marks = [90, 60, 60, 90, 80, 52, 48, 14, 99];

// let newElement = marks.push(90);

// console.log(newElement);

// let marksOver25 = marks.filter((element) => element > 70);

// console.log(marksOver25);

// function isEven(num) {
//   return num % 2 === 0;
// }
// const newArray = marks.filter(isEven);
// console.log(newArray);

// function isEven(num) {
//   return num % 2 !== 0;
// }
// const newArray = marks.filter(isEven);
// console.log(newArray);

// let marks = [90, 60, 60, 90];

// for (let i = 0; i <= marks.length; i++) {
//   console.log(marks[i]);
// }

// let newArray = marks.forEach((x) => x * 2);

// let doubleArray = marks.map((item) => item / 2);
// console.log(doubleArray);

// function sayHello() {
//   console.log("Hello");
// }

// function getEight() {
//   return 8;
// }

// let newvar = getEight();
// let newArray = marks.map((item) => item / 2);
// newArray.forEach((Element) => console.log(Element));
// marks.map((item) => item / 2).forEach((item) => console.log(item));

// let firstName = "Waleed";
// let lastName = "Kaati";
// let weight = 95;
// let height = 1.8;
// const calculateBmi = () => {
//   return weight / (height * height);
// };
// let dimensions = [95,1.8]

// let firstName2 = "Omar";
// let lastName2 = "Alahmed";
// let weight2 = 80;
// let height2 = 1.9;

// let firstName3 = "Sara";
// let lastName3 = "AlMustafa";
// let weight3 = 100;
// let height3 = 1.5;
// dimensions2 = [1.5,100]

// function calculateBmi(weight, height) {
//   return weight / (height * height);
// }
// function calculateBmi(dimensions) {
//   return dimensions[0] / (dimensions[1] * dimensions[1]);
// }

// // let bmi1 = calculateBmi(weight, height);
// // console.log(bmi1);

// // let bmi2 = calculateBmi(weight2, height3);
// // console.log(bmi2);

// let waleed = {
//   firstName: "Waleed",
//   lastName: "Kaati",
//   weight: 95,
//   height: 1.8,
// };

// let sara = {
//   firstName: "Sara", // key : value pairs
//   lastName: "AlMustafa",
//   weight: 100,
//   height: 1.5,
// };

// console.log(waleed["height"]);
// console.log(sara["lastName"]);

// function calculateBmi(person) {
//   return person["weight"] / (person["height"] * person["height"]);
// }

// let waleedBmi = calculateBmi(waleed);
// // console.log(waleedBmi);
// waleed["weight"] = 80;
// console.log(calculateBmi(waleed));
// sara.weight = 52;
// sara["weight"] = 52;
// sara.age = 20;
// sara["age"] = 30;
// console.log(sara.age);

// let marks2 = [90, 80];
// marks2[2] = 70;
// console.log(marks2);

// let iphone17 = {
//   price:2000,
//   color:"black",

// }

// let student = {
//   program: "Btec L5",
//   age: 22,
//   marks: [90, 80, 60],
// };
// student.marks = [91, 81, 61];
// // console.log(student.marks);
// delete student.age;

// console.log(student);

// let mobile = {
//   brand: "Samsung",
//   model: "s24",
//   price: 200,
// };

// mobile.price = 500;
// mobile["price"] = 500;

// let requestedInfo = "brand";

// console.log(mobile.requestedInfo);
// console.log(mobile[requestedInfo]);

// const isEven = (num) => {
//   return num % 2 === 0;
// };

// let student = {
//   program: "Btec L5",
//   age: 22,
//   marks: [90, 80, 60],
// };

// function calculateAverage(marks) {
//   let total = 0;
//   for (let i = 0; i < marks.length; i++) {
//     total += marks[i];
//   }
//   return total;
// }

// const calculateAvg = (marks)=>{
//   let total = 0;
//   for (let i = 0; i < marks.length; i++) {
//     total += marks[i];
//   }
//   return total;
// }

// let student = {
//   program: "Btec L5",
//   age: 22,
//   marks: [90, 80, 60],
//   average: function (marks) {
//     let total = 0;
//     for (let i = 0; i < marks.length; i++) {
//       total += marks[i];
//     }
//     return total / marks.length;
//   },
// };

// let result = student.average(student.marks);
// console.log(result);

let btecStudent = {
  program: "Btec L5",
  age: 22,
  marks: [90, 80, 60],
  email: "sara@gmail.com",
  average: function () {
    let total = 0;
    for (let i = 0; i < this.marks.length; i++) {
      total += this.marks[i];
    }
    return total / this.marks.length;
  },
};

console.log(student.average());

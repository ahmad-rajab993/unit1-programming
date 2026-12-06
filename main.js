function calculateAverage(marks) {
  if (!marks) return 0;

  let total = 0;

  for (let i = 0; i < marks.length; i++) {
    total += marks[i];
  }
  return total / marks.length;
}

// let ahmedMarks = [90, 60, 50];

// let ahmedAverage = calculateAverage();

// console.log(ahmedAverage);

function evaluateStudent(marksAverage) {
  if (marksAverage > 75) {
    return "Good";
  } else if (marksAverage >= 60) {
    return "Pass";
  } else {
    return "Fail";
  }
}

// let abdullahMarks = [60, 75, 40];

// let abdullahMarksAverage = calculateAverage(abdullahMarks);
// let abdullahEvalution = evaluateStudent(abdullahMarksAverage); // pipe line

// console.log(abdullahMarksAverage);
// console.log(abdullahEvalution); // abstraction

// function printStudentResult(stname, stmarks) {
//   let marksAverage = calculateAverage(stmarks);
//   let evaluation = evaluateStudent(marksAverage);

//   console.log(`hello ${stname}`);
//   console.log(`your average is ${marksAverage}`);
//   console.log(`your evaluation is ${evaluation}`);
// }

// function printStudentResult(stname, stmarks) {
//   console.log(`hello ${stname}`);
//   //   console.log(`your average is ${calculateAverage(stmarks)}`);
//   console.log(
//     `your evaluation is ${evaluateStudent(calculateAverage(stmarks))}`,
//   );
// }

// let student = "Abdullah";
// let abdullahMarks = [98, 75, 95];

// printStudentResult(student, abdullahMarks);

// let average = 87;
// let result = average > 60 ? "Pass" : "Fail"; // ternary operator

// if (average > 60) {
//   result = "pass";
// } else {
//   result = "Fail";
// }

// console.log(result);

// function calculateArea(length, width) {
//   if (width) {
//     return length * width;
//   } else {
//     return length * length;
//   }
// }

// function sayHello(name = "Guest") {
//   console.log(`Hello ${name}`);
// }

// sayHello();
// sayHello("Ali");

// function calculateArea(length, width) {

//   return width ? length * width : length * length;
// }

function calculateArea(length, width) {
  if (!width) {
    width = length;
  }

  return length * width;
}
function calculateArea(length, width = length) {
  return length * width;
}

// let l1 = 80;

// let area = calculateArea(l1);
// console.log(area);

// function calculateTotal(amount, price) {
//   return amount * price;
// }

// function addTax(invoiceTotal) {
//   return invoiceTotal * 1.1;
// }

// function addDiscount(hasCoubun, invoiceTotal) {
//   return hasCoubun ? invoiceTotal - 5 : invoiceTotal;
// } //solid

// function printInvoiceNetvalue(amount, price, hasCoubun) {
//   let totalBeforeTax = calculateTotal(amount, price);
//   let totalAfterTax = addTax(totalBeforeTax);
//   let totalAfterDiscount = addDiscount(hasCoubun, totalAfterTax);
//   console.log(totalAfterDiscount);
// }
// printInvoiceNetvalue(5, 10, false);

function sumTwoNumbers(num1, num2) {
  return num1 + num2;
}
const pi = 3.14;

const addNumbers = (num1, num2) => {
  return num1 + num2;
};

// console.log(addNumbers(3, 7));

const sumNumbers = (num1, num2) => num1 + num2;

// console.log(sumNumbers(7, 13));

// const printNumber = (num) => console.log(num);
const printNumber = num => console.log(num);

// printNumber(90);

// const sayHello = ()=> console.log("Hello");

// const sayHello = () => {
//   console.log("Hello");
//   console.log("Hello Again");
// };

// sayHello();

// const calculateApprovedWeight =(weight , x,y,z) => {
//   let volume = x*y*z/5000;
  
//   if(volume>weight){
//     return volume;
//   }else{
//     return weight;
//   }
// }

// const calculateApprovedWeight =(weight , x,y,z) => {
//   let volume = x*y*z/5000;
//   return volume>weight ? volume : weight;
// }
// console.log (calculateApprovedWeight (50,80,80,60))

// const calculateAirVolume = (x,y,z)=> {
//   return x*y*z/5000;
// }

// const calculateSeaVolume = (x,y,z)=> {
//   return x*y*z/6000;
// }



// const calculateApprovedWeight =(weight , x,y,z , shippingType) => {
//   let volume = shippingType ==="Air" ? calculateAirVolume(x,y,z) : calculateSeaVolume(x,y,z);
//   return volume>weight ? volume : weight;
// }

// console.log (calculateApprovedWeight (50,80,80,60, "Sea"))


// const calculateLandVolume = (x,y,z)=> {
//   return x*y*z/7000;
// }

// const calculateAirVolume = (x,y,z)=> {
//   return x*y*z/5000;
// }

// const calculateSeaVolume = (x,y,z)=> {
//   return x*y*z/6000;
// }


// const calculateApprovedWeight =(weight , x,y,z , volumeCalculateFunction) => {
//   let volume = volumeCalculateFunction(x,y,z);
//   return volume>weight ? volume : weight;
// }


// // let approvedWeight = calculateApprovedWeight(65,80,80,57,calculateSeaVolume);

// // console.log(approvedWeight);


// let approvedWeight = calculateApprovedWeight(40,80,80,57, (x,y,z) =>{ return (x-1)*(y-1)*(z-1)/6000}); //anynomous
// // let approvedWeight = calculateApprovedWeight(40,80,80,57, (x,y,z) => (x-1)*(y-1)*(z-1)/6000); //call back function

// console.log(approvedWeight);

let marks = [60,76,90];

// marks.push(80)

// console.log(marks);

// for(let i= 0; i<marks.length ; i++){
//   console.log(marks[i]);
// }


// marks.forEach((mark)=>{console.log(mark)} )
// marks.forEach( mark => console.log(mark+ 10) );

// marks.forEach( mark =>{
// console.log(`actual mark ${mark}`)
// console.log(`the mark after adding 10 mark ${mark+10}`)
// }  );

// let newMarks = marks.map( mark=> mark*2 );

// console.log(newMarks);

const doubleMark= mark => mark*2;


let newMarks = marks.map(doubleMark);

console.log(newMarks);
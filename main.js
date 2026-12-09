// function calculateApprovedWeight(weight, x, y, z) {
//   let volume = (x * y * z) / 5000;
//   if (volume > weight) {
//     return volume;
//   } else {
//     return weight;
//   }
// }
// function calculateApprovedWeight(weight, x, y, z, calcuateVolume) {
//   let volume = calcuateVolume(x, y, z);
//   return volume > weight ? volume : weight;
// }

// function calculateSeavolume(x, y, z) {
//   return (x * y * z) / 6000;
// }

// function calculateAirvolume(x, y, z) {
//   return (x * y * z) / 5000;
// }

// function calculateLandvolume(x, y, z) {
//   return (x - 1)(y - 1)(z - 1) / 6000;
// }

// let newShipmentWeight = 60;

// let newShipment = calculateApprovedWeight(60, 72, 74, 60, (x, y, z) => {
//   return (x * y * z) / 5000;
// });
// // console.log(newShipment);
// newShipment = calculateApprovedWeight(
//   60,
//   72,
//   74,
//   60,
//   (x, y, z) => (x - 5)(y - 5)(z - 5) / 300,
// );

// function printinvoiceDetails(productName, quantity, price, calculateDiscount) {
//   let total = price * quantity;
//   let discount = calculateDiscount(total);
//   let netTotal = total - discount;
//   console.log(`
//        the product name is ${productName}
//        the quantity is ${quantity}
//        the price is ${price}
//        the net total is ${netTotal}
//         `);
// }

// printinvoiceDetails("Mouse", 3, 200, () => 5);
// printinvoiceDetails("Mouse", 3, 200, (total) => total * 0.1);
// printinvoiceDetails("Mouse", 2, 200, (total) => {
//   if (total > 500) {
//     return total * 0.2;
//   } else {
//     return 0;
//   }
// });

// function printNetSalary( salary, calculateDeduction,absenceDaysCount) {
  
//    let deduction = calculateDeduction(salary,absenceDaysCount)
//     let netSalary =salary- deduction;
//   console.log(netSalary);
// }

// // printNetSalary(27000,(salary,absenceDaysCount)=>salary/30*absenceDaysCount,7);
// // printNetSalary(27000,(salary,absenceDaysCount)=>absenceDaysCount*1000,7);
// printNetSalary(27000,(salary,absenceDaysCount)=>{
//   if(absenceDaysCount>3) return 5000;
//   else if(absenceDaysCount>0) return 2000;
//   return 0;
// },-10);

// let marks = [90,80,60,52,74,83,42];

// let newArray = marks.filter((item)=> item>60)
// let newArray = marks.filter((item)=> item % 2 ===0)
// let newArray = marks.filter((item)=> item % 2 !==0)

// console.log(newArray);
// let marks = [90,80,60];

// for(let i=1; i<marks.length; i++){
//   console.log(marks[i]);
// }
// marks.forEach((element)=> console.log(element));

// let doubledArray = marks.map((item)=> item*2)
// console.log(doubledArray);

let name = "Ali";
let height = 1.8;
let weight = 77;
let marks = [ 90,80,70,52]
let calculateAverage = (marks)=> {
  let sumOfMarks =0
  for(let i =0; i<marks.length;i++){
    sumOfMarks +=marks[i];
  }
  return sumOfMarks/marks.length;
}
// let dimensions1 =[77,1.8]

// let name2 = "Mustafa";
// // let height2 = 1.6;
// // let weight2 = 67;
// let dimensions2=[1.6,67]

// let name3 = "sara";
// let height3 = 1.9;
// let weight3 = 91;

// function calculateBmi (weight, height){
//   return weight/ (height*height);
// }


// let bmi1 = calculateBmi(weight,height);
// let bmi2 = calculateBmi(weight3,height2);


// function calculateBmi (dimensions){
//   return dimensions[0]/ (dimensions[1]*dimensions[1]);
// }
// let bmi1 = calculateBmi(dimensions);


let ali ={
  name: "Ali alsaleh", // key value pairs
  weight: 90,
  height: 1.7,
  
}

// console.log(ali["weight"]);

// ali["age"]=20;

// console.log(ali)
// ali["height"]= null

// delete ali["height"]
// console.log(ali)

// console.log(ali.height);
// console.log(ali["height"]);

// ali.email = "Ali@gmail.com";

// delete ali.weight
// ali.height = 2.1;
// console.log(ali)

// let s23 ={
//   brand: "samsung",
//   model: 2022,
//   price: 5000
// }

// s23['price'] = 500;
// s23.color ="purple";
// delete s23.model;

// console.log(s23);


let s23 ={
  brand: "samsung",
  model: 2022,
  price: 5000
}

// let requestedInfo = "model";

// console.log(s23.requestedInfo)
// console.log(s23[requestedInfo])

// function printProperty(propName){
//   console.log(s23[propName]);
// }

// let info = "model";

// printProperty(info);

// let samer ={
//   name: "samer alsaleh", // key value pairs
//   weight: 90,
//   height: 1.7,

// }

// console.log(samer.marks[3]);

// samer.marks.push(99);
// console.log(samer.marks);

let samer2 ={
  name: "samer alsaleh", // key value pairs
  weight: 90,
  height: 1.7,
  marks: [89,70,40,32],
  calculateAverage: function (){
  let sumOfMarks =0
  for(let i =0; i<this.marks.length;i++){
    sumOfMarks +=this.marks[i];
  }
  return sumOfMarks/this.marks.length;
}
}

let samerAverage = samer.calculateAverage();

console.log(samerAverage);
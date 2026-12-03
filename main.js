// let mark1 = 70;
// let mark2 = 60;
// let mark3 = 87;
// let mark4 = 60;

// let marks = [70, 60, 87, 60];

// // console.log(marks);

// //  marks = [70, 65, 87, 60];

// // console.log(marks);

// // console.log(marks[7]);

// marks[1] = 65;

// console.log(marks);

// let names = ["ahmed", "Ali", "Sara", "Hanan"];

// names[0] = "Abdullah";

// console.log(names[0]);

// names[4] = "Adnan";

// console.log(names[4]);
// console.log(names);

// names[9] = "Samer";
// console.log(names);

// names.push("Mariam");

// console.log(names);

// ex:29

// let marks = [65, 82, 47, 90];

// console.log(marks[1]);

// marks[2] = 74;

// console.log(marks);

// Ex:30

// let orders = [1042, 1048, 1051, 1062, 1095];
// orders[4] = 1073;

// console.log(` the count of orders is ${orders.length}`);

// console.log(orders[orders.length - 1]);

// orders.push(1073);

// console.log(orders.length);

// console.log(orders[orders.length - 1]);

// EX: 31
// let temps = [18, 21, 19, 24, 22, 25];

// for (let i = 0; i < temps.length; i++) {
//   console.log(` Day${i + 1}:  ${temps[i]}`);
// }

// let names = ["ahmed", "Ali"];

// names.unshift("Sara");
// names.pop();
// names.shift();
// console.log(names);

// let sales = [120, 80, 150, 90, 60];
// let totalSales = 0;
// for (let i = 0; i < sales.length; i++) {
//   totalSales += sales[i];
// }

// console.log(totalSales);
// console.log(totalSales / sales.length);

// let sales = [120, 80, 150, 90, 160];
// let sum = 0;

// for (let i = 0; i < sales.length; i++) {
//   sum += sales[i];
// }

// let average = sum / sales.length;

// console.log("Total sales:", sum);
// console.log("Average daily sales:", average);

let stands = [8, 3, 5, 0, 2, 9];
let standsCount = 0;
for (let i = 0; i < stands.length; i++) {
  if (stands[i] < 5) {
    console.log(i + 1);
    standsCount++;
  }
}
console.log(`the count of stands is ${standsCount}`);

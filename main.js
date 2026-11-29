// let mark1 =70;
// let mark2 =75;
// let mark3 = 80;
// let mark4 =45;
// let mark5= 80;

// let avg = (mark1 + mark2 + mark3 + mark4)/4

// let marks = [70,75,80,45,80, 80] // array

// // console.log(marks[3]);

// marks[0]=60;

// console.log(marks[9]);

// let marks =[65,82,47,90];

// console.log(`The second student's mark is ${marks[1]}`);
// marks[2]=74;

// console.log(marks);

// let marks = [20,25,14];

// let lastItem =marks.length-1

// console.log(marks[lastItem]);

// let marks = [20,25,14];

// marks.push(80);

// console.log(marks);
// console.log(marks[3])

// let orders = [1042,1048,1051,1062];

// console.log(orders.length);
// let lastItem = orders[orders.length-1]
// console.log(lastItem);
// orders.push(1073);
// console.log(orders.length);
// lastItem = orders[orders.length-1]
// console.log(lastItem);

// let marks =[25,30,40];

// for(let i=0; i<marks.length; i++){

//     console.log(marks[i]);
// }

// let temprtures= [18,21,19,24,22];

// for(let i=0; i<temprtures.length;i++){
//     console.log(`Day${i+1}: ${temprtures[i]}`);
// }

// let sales =[120,80,150,90,60];
// let total =0;
// for(let i=0; i<sales.length;i++){
//     total= total + sales[i];
// }

// console.log(` total sales is ${total}`);
// console.log(` Average of sales is ${total/sales.length}`);

let names = ["Abdullah", "samer", "mahmoud", "sara"];

// names.pop();
// names.pop();
// names.push("Abdurahman");
// console.log(names);

// names.unshift("Ahmed");
// console.log(names);

// names.shift();
// console.log(names);

// let stands = [8, 3, 5, 0, 2, 9];
// let unfilledStandsCount =0;
// for(let i=0;i<stands.length;i++){
//     if(stands[i]<5){
//         console.log(i+1);
//         unfilledStandsCount++;
//     }
// }
// console.log("count of unfilled stands is " + unfilledStandsCount);

let seats = [1, 1, 1, 1, 1, 1];

let isThereAvailableSeats;

for (let i = 0; i < seats.length; i++) {
  if (seats[i] === 0) {
    seats[i] = 1;
    console.log(i + 1);
    isThereAvailableSeats = true;
    break;
  }
}

if (!isThereAvailableSeats) console.log("there are no available seats");

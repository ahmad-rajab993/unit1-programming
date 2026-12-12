// function printSalaryDetails(employeeName, baseSalary,department,absenceDaysCount,calculateDeduction){
//     let deduction = calculateDeduction(absenceDaysCount,baseSalary)
//     let netSalary=baseSalary - deduction

//     console.log(`
//         employee name is ${employeeName}
//         department is ${department}
//         base salary is ${baseSalary}
//         deduction is ${deduction}
//         net salary is ${netSalary}
//         `)
// }

// // printSalaryDetails("Waleed",27000,"HR",7,(dayscount, bSalary)=>{return bSalary/30*dayscount});
// // printSalaryDetails("Waleed",27000,"HR",7,(dCount,bSalary)=>{return dCount*1000});
// printSalaryDetails("Waleed",27000,"HR",2,(absenceDaysCount,baseSalary)=>{
//    return absenceDaysCount>3 ? 5000 : 2000;
// });

let mobile = {
  brand: "samsung",
  model: "s26",
  price: 320,
  printPrice: function () {
    console.log(this.price);
  },
  applyDiscount() {
    this.price > 500 ? (this.price *= 0.9) : (this.price *= 0.95);
  },

  printDetails() {
    for (let k in this) {
      // console.log(typeof k)
      if (typeof this[k] != "function") {
        console.log(`${k} : ${this[k]}`);
      }
    }
  },
};

mobile.price = 500;
mobile["price"] = 500;
mobile.color = "purple";
delete mobile.brand;

// let requestedInfo = 'price';

// // console.log(mobile[requestedInfo]);

// for(let k in mobile){
//     console.log(`${k} : ${mobile[k]}`)
// }

// mobile.incresePrice = function (){
//    return  this.price = this.price + this.price * 0.2
// }

// let newPrice = mobile.incresePrice();
// console.log(newPrice)

// mobile.applyDiscount()
// console.log(mobile.price);

let x = 500;
// console.log(typeof x)

// console.log(typeof mobile.applyDiscount)
// console.log(typeof mobile.price)

// for(let k in mobile){
//     // console.log(typeof k)
//     if(typeof mobile[k] != "function"){

//         console.log(`${k} : ${mobile[k]}`)
//     }
// }

// mobile.printDetails();

let marks = [80,70,60,92];

// console.log(marks.length)
// marks.forEach()


// let ahmed ={
//     age: 20,
//     email:"ahmed@gmail.com",
//     marks: [90,65,80],
//     calculateAvg(){

//         let total = 0;
//         for( let markKey in this.marks){
//             total += this.marks[markKey]
//         }
//         return total/this.marks.length
//     }
// }

// // let ahmedAvg = ahmed.calculateAvg();
// // console.log(ahmedAvg);

let adnan ={
     age: 45,
    email:"adnan@gmail.com",
    marks: [99,98,92],
    calculateAvg(){

        let total = 0;
        for( let markKey in this.marks){
            total += this.marks[markKey]
        }
        return total/this.marks.length
    }
}

// console.log( adnan.calculateAvg === ahmed.calculateAvg);


function Student(age,email,marks){ // constructor
    this.age = age;
    this.email = email,
    this.marks=marks
 
}
Student.prototype.calculateAvg=function(){

        let total = 0;
        for( let markKey in this.marks){
            total += this.marks[markKey]
        }
        return total/this.marks.length
    }

let mohammed = new Student(33,"mohammed@gmail.com", [88,90,59]);
let samer = new Student(22,"samer@gmail.com", [70,52,59]);

// console.log(mohammed);
// console.log(mohammed.calculateAvg());
// console.log(mohammed.calculateAvg === samer.calculateAvg);
console.log(mohammed.calculateAvg());
console.log(samer.calculateAvg());
console.log(mohammed);
// let ali = {
//     name: "Ali",
//     age: 20,
//     marks : [20,78,89],
//     // calculateAverage(){
//     //     let sum = 0;
//     //     for(let key in this.marks){
//     //         sum+=this.marks[key]
//     //     }
//     //     return sum/this.marks.length;
//     // }
// } 




// function Student(name, age, marks){
//     this.name= name;
//     this.age=age;
//     this.marks = marks
// }

// Student.prototype.getAverage = function (){
//         let sum = 0;
//         for(let key in this.marks){
//             sum+=this.marks[key]
//         }
//         return sum/this.marks.length;

//     }
//  ;
// const ahmed = new Student("ahmed",32,[89,99,70]);
// console.log(ahmed);
// console.log(ahmed.getAverage());

// key : value pairs -- key is string

// console.log(ali.calculateAverage());


// let names =["ahmed","ali"]; // key : value pairs key: numbder(index)

// for(let i=0;i<=names.length;i++){
//     console.log(names[i]);
    
// } 
// names.forEach()
// names.map()

// for(let key in names){
//     console.log(key)
// }

// for(let key in ali){
//     console.log(key);
// }

// for(let value of names){
//     console.log(value);
// }

// for(let value of ali){ // wrong code
//     console.log(value)
// }

class Student{ // OOP 
// name;
// age;
// marks;
constructor(name,age,marks){
this.name =name;
this.age=age;
this.marks=marks;
}
getAVG (){
        let sum = 0;
        for(let key in this.marks){
            sum+=this.marks[key]
        }
        return sum/this.marks.length;

    }
}

let sara = new Student("sara", 20,[89,90,70]);
let lara = new Student("lara", 35,[67,67,90]);
// console.log(sara.getAVG());
console.log(sara.getAVG===lara.getAVG);

// let abdullah ={
//     name:

// }
// let car ={
//     model: "toyota",
//     price: 56000,
//     seatsCount: 4
// }
// let info = "seatsCount"

// // console.log(car["seatsCount"])
// // console.log(car[info])

// console.log(info)

// console.log(car[info])



// let student={
//     name: "ahmed",
//     age: 30,
//     program: "Btec L5",
//     marks: [56,69,73]
// }

// function calculateAvg(marks){
// let sum=0
// for(let key in student.marks){
//     sum+=student.marks[key]
// }
// }

// let mark =student.marks[0];
// console.log(mark)

// let marks = [90,80,70,89,90] // key: value pairs 0 1 2 3 

// for(let k in marks){
//     console.log(marks[k])
// }

// let car ={
//     model: "toyota",
//     price: 56000,
//     seatsCount: 4
// }

// // console.log(car)

// // for(let key in car){
// //     console.log(key, " : ",car[key])
// // }

// function calculateAvg(name , ...marks){ // rest parameters
//     let sum =0;
//     for( let key in marks){
//         sum+= marks[key];
//     }
//     console.log(name)
//     console.log(sum/marks.length)
// }

// calculateAvg("ahmed",90,80,69,90,56,90,89)

// let marks = [90,78,89,89]

// for(let mark of marks){
//     console.log(mark);
// }

// let car ={
//     model: "toyota",
//     price: 56000,
//     seatsCount: 4
// }


// for(let value of car){
//     console.log(value)
// }
// function calculateAvg (marks){
//     let sum =0;
//     for( let key in marks){
//         sum+= marks[key];
//     }
//     return sum/marks.length;
// }

// let ahmed={
//     name: "ahmed",
//     age: 30,
//     program: "Btec L5",
//     marks: [56,69,73],
//     // avg: 0,
//     // getAvg: function (){
//     //       let sum =0;
//     // for( let key in this.marks){
//     //     sum+= this.marks[key];
//     // }
//     //  this.avg =sum/this.marks.length;
//     // }
//      getAvg (){
//           let sum =0;
//     for( let key in this.marks){
//         sum+= this.marks[key];
//     }
//      return sum/this.marks.length;
//     }
// }




// let student2 = {
//       name: "samer",
//     age: 22,
//     program: "Btec L7",
//     marks: [56,69,77,90,89]
// }

// let studentAvg = ahmed.getAvg();
// console.log(studentAvg);

// ahmed.getAvg();
// // console.log(ahmed.avg);
// ahmed.marks.push(90);
// console.log(ahmed.marks)
// ahmed.getAvg();
// console.log(ahmed.avg);

// console.log(ahmed.getAvg());
// ahmed.marks.push(80);
// console.log(ahmed.getAvg());


//  let student2 = {
//       name: "samer",
//     age: 22,
//     program: "Btec L7",
//     marks: [56,69,77,90,89],
//     getAvg (){
//           let sum =0;
//     for( let key in this.marks){
//         sum+= this.marks[key];
//     }
//      return sum/this.marks.length;
//     }
// }

// for(let key in student2){
//     if(typeof student2[key] != "function")
//     console.log(key , student2[key]);
    
// }

// let x =90;

// console.log(typeof x);


// let ahmed={
//     name: "ahmed",
//     age: 30,
//     program: "Btec L5",
//     marks: [56,69,73],

//      getAvg (){
//           let sum =0;
//     for( let key in this.marks){
//         sum+= this.marks[key];
//     }
//      return sum/this.marks.length;
//     }
// }

//  let samer = {
//       name: "samer",
//     age: 22,
//     program: "Btec L7",
//     marks: [56,69,77,90,89],
//      getAvg (){
//           let sum =0;
//     for( let key in this.marks){
//         sum+= this.marks[key];
//     }
//      return sum/this.marks.length;
//     }
// }

// let sara={
//        name: "sara",
//     age: 45,
//     program: "Btec L9",
//     marks: [90,69,77,90,89],
//      getAvg (){
//           let sum =0;
//     for( let key in this.marks){
//         sum+= this.marks[key];
//     }
//      return sum/this.marks.length;
//     }
// }



// // console.log(ahmed.getAvg == samer.getAvg);

// function Student(name,age,program,marks){ // constructor
//     this.name =name;
//     this.age =age;
//     this.program =program;
//     this.marks=marks;
// }
// Student.prototype.getAvg = function (){
//           let sum =0;
//     for( let key in this.marks){
//         sum+= this.marks[key];
//     }
//      return sum/this.marks.length;
//     }


// let abdullah = new Student("abdullah",29,"Btec level 7",[80,60,70]); 
// let lara = new Student("lara",9,"Btec level 2",[10,9.5,10,9])

// // console.log(abdullah);
// // console.log(lara);
// // console.log(lara.getAvg());
// // console.log(abdullah.getAvg === lara.getAvg);
// console.log(abdullah)
// console.log(abdullah.getAvg());
// console.log(lara.getAvg());


class Student{ // introduction to oop
    constructor(name,age,program,marks){
        this.name=name;
        this.age=age;
        this.program=program;
        this.marks=marks;
    }
     getAvg (){
          let sum =0;
    for( let key in this.marks){
        sum+= this.marks[key];
    }
     return sum/this.marks.length;
    }
} 

// let ahmed = new Student();
// ahmed.age =20;
// ahmed.name= "Ahmed";
// ahmed.program ="L7";
// ahmed.marks = [90,98];
// console.log(ahmed);

let mohammed = new Student("mohammed",44,"L9",[80,82,90]);

// console.log(mohammed);
// console.log(mohammed.getAvg());

let mustafa = new Student("Mustafa",18,"L3",[87,88,40]);
mustafa.name = "Mustafa alhadi";

console.log(mustafa.name);
// console.log(mustafa.getAvg());
console.log(mohammed.getAvg === mustafa.getAvg);


// dom document object model


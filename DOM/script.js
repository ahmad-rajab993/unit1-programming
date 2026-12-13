// let news = document.getElementById("news");
// let weatherNews = news.getElementsByClassName("highlight");
// console.log(weatherNews.length)
// console.log(weatherNews[0].innerHTML);

// let urgentNews = document.getElementsByClassName('urgent');
// console.log(urgentNews[0].textContent)
// naming convention
// pageTitle // camel case
// StudentAverage // pascal case
// first_name // snake case
// page-title // kebap case

// let news = document.getElementById("news");
// let firstNews = news.getElementsByTagName("p")[0];
// console.log(firstNews)
// firstNews.classList.add("urgent")

// alert(" you are openning my site")

// let applyClass = prompt("do you want to apply class urgent to the first news?(Y/N) ")

// if (applyClass === "Y") {
//     let news = document.getElementById("news");
// let firstNews = news.getElementsByTagName("p")[0];
// console.log(firstNews)
// firstNews.classList.add("urgent")
// }

//  let fruitElement = document.getElementById("fruits");
//  console.log(fruitElement)

// let fruits= document.getElementById("fruits").getElementsByTagName("li"); //HTMLCollection not array array-like

// // console.log(fruits.length)

// for(let i =0 ; i<fruits.length;i++){
//    console.log( `${i+1}- ${fruits[i].innerText}`)

// }

// let ahmed= {
//     name:"ahmed"
// }
// ahmed.age =20;

// const newLi = document.createElement("li");
// newLi.innerText= "WaterMelon";
// // document.body.append(newLi)

// let fruits = document.getElementById("fruits");

// const fruitsList= fruits.getElementsByTagName("li");
// console.log(fruitsList.length)


// fruits.append(newLi)

// console.log(fruitsList.length)
// let item = document.querySelectorAll("p");
// console.log(item)

const subscribeCheckbox = document.querySelector('#signup-form input[type ="checkbox"]');

console.log(subscribeCheckbox.id);
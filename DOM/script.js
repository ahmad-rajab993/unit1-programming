// console.log("Hi")
let firstHeader = document.getElementById("page-title"); // naming convention
let clientResponse=prompt("enter title")
// console.log(firstHeader);
firstHeader.innerText = clientResponse;
firstHeader.style.color= "red";
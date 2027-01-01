// import {URL,KEY} from "./settings.js"

// console.log("hello");

// naming convention

// pascal case  StudentFirstName
// camel case studentFirstName
//kebap case  student-first-name
// sake case student_first_name
// capital snake case STUDENT_FIRST_NAME
import { URL,KEY,IMAGES_PATH } from "./settings.js";
import { getData } from "./api.js";
let products=[];
let categories=[];





async function displayProducts(){
products =await getData("products");
categories= await getData("categories")

let newContent = products.map((product) => {

  let category = categories.find((category)=> category.id === product.category_id )
// let categoryName = category.name
  return `<div class="card">
        <img src="${IMAGES_PATH}/${product.image}" alt="Laptop" />
        <div class="meta">
          <span class="category">${category.name}</span>
          <span class="stock in">In stock: ${product.quantity}</span>
        </div>
        <h2>${product.name}</h2>
        <p class="description">
        ${product.description}
        </p>
        <p class="price">${product.price} $</p>
        <div class="actions">
          <button class="view" data-product-id=${product.id}>View</button>
          <button class="edit light">Edit</button>
          <button class="delete" data-product-id=${product.id} >Delete</button>
        </div>
      </div>`
}).join("")


const mainDiv = window.document.querySelector(".products");
mainDiv.innerHTML = newContent
}
await displayProducts();
// window.deleteProduct =deleteProduct;

// async function deleteProduct(id){

//   if(response.ok){

//     await displayProducts();
//   }else{
//     alert("failed to delete");
//   }
// }

// function sayHello(){
//   console.log("Hello")
// }
// const deleteButton = document.querySelector(".delete");
// deleteButton.onclick = sayHello;
// deleteButton.onclick = ()=>{
// console.log("Hello")
// } 
// deleteButton.onclick= ()=>console.log("Hi")
// deleteButton.addEventListener("click",()=> console.log("hello"));
// deleteButton.addEventListener("mouseover", ()=> console.log("Hi"));
// const ourProducts = document.getElementsByTagName("h1")[0];
// ourProducts.remove();

const deleteButtons= document.querySelectorAll(".delete");

deleteButtons.forEach((btn)=>btn.addEventListener("click",async (event)=>{
 const id =event.target.dataset.productId;
  const response =await fetch(URL+`products?id=eq.${id}`,{
    method:"DELETE",
    headers:{
      apikey: KEY
    }
  })
  event.target.closest(".card").remove();
}
))


const viewBtns = document.querySelectorAll(".view");

viewBtns.forEach((btn)=>btn.addEventListener("click",()=>{
const id=btn.dataset.productId;
  window.location=`./product.html?id=${id}&name=ahmed`}));
  
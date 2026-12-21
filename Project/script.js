// import {  IMAGES_PATH } from "./products.js";
// import { categories } from "./categories.js";
const IMAGES_PATH ="./images";
const URL="https://plewoisaxqutjaufzuzy.supabase.co/rest/v1/"
const KEY="sb_publishable_sQKMbKwu5xzgFDrE0laweA_MTqT06wf"

const requestBody ={
  method: "GET",
  headers:{
    apikey: KEY
  }}
const response = await fetch(URL+"products",requestBody)

  const products = await response.json();

  const categoriesResponse = await fetch(URL+"categories",requestBody)
  let categories = await categoriesResponse.json();



let newContent = products.map((product) => {
// let catId = product.category_id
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
          <button class="view">View</button>
          <button class="edit light">Edit</button>
          <button class="delete">Delete</button>
        </div>
      </div>`
}).join("")
// console.log(newArray)

// let singleString = newArray[0]+ newArray[1]
// let singleString = newArray.join("")
// console.log(singleString)

const mainDiv = document.querySelector(".products");
// const mainDiv = document.getElementsByClassName("products");
mainDiv.innerHTML = newContent

// let names =["ahmed","ali","waleed"];

// let allNames = names.join("")
// console.log(allNames);


//dsghsdisdgad
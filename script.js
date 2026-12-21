// import {products} from "./products.js"

const URL="https://zkagetwkjzzrzekipjli.supabase.co/rest/v1/products"; // we have added /rest/v1
const KEY="sb_publishable_XnJuy37vtJG8jxMVIEBmrg_7s-Yv3z5";

const requestOobject = {
   method:"GET",
    headers:{
        apikey:KEY
    }
};

const response = await fetch(URL,requestOobject);
const products = await response.json();

const IMAGES_PATH ="./images";
let productsDiv =products.map((el)=> {
    return `
    <div class="card">
        <img src="${IMAGES_PATH}/${el.image}" alt="Laptop" />
        <div class="meta">
          <span class="category">${el.category_id}</span>
          <span class="stock in">In stock: ${el.quantity}</span>
        </div>
        <h2>${el.name}</h2>
        <p class="description">
         ${el.description}
        </p>
        <p class="price">${el.price} $</p>
        <div class="actions">
          <button class="view">View</button>
          <button class="edit light">Edit</button>
          <button class="delete">Delete</button>
        </div>
      </div>
    `}).join("")
 // https request // rest api
    
    console.log(products)

let productDiv = document.getElementsByClassName("products")[0];
productDiv.innerHTML= productsDiv;


// database password 1122334455!!@@##$$

// const response = await fetch("https://jsonplaceholder.typicode.com/posts");
// // console.log(response);
// const data = await response.json();
// console.log(data);
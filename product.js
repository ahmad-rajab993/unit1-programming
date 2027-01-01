import { URL,KEY } from "./settings.js";

// console.log(window.location.search);
let id = new URLSearchParams(window.location.search).get("id");

async function getProduct(){


const response =await fetch(`${URL}/products?id=eq.${id}`,{
    method: "GET",
    headers:{
        apikey:KEY
    }
})

const products = await response.json();
const product=products[0];
return product;

}
let product =await getProduct();


const detailedDiv = document.getElementsByClassName("product-details")[0];

detailedDiv.innerHTML =`<div class="product-image">
          <img src="./images/${product.image}" alt="Laptop" />
        </div>
        <div class="product-info">
          <span class="category">${product.category_id}</span>
          <h2>Camera</h2>
          <p class="description">${product.name}</p>
          <div class="product-numbers">
            <div class="info-box">
              <span>$Price</span>
              <strong>${product.price} $</strong>
            </div>
            <div class="info-box">
              <span>Quantity</span>
              <strong>${product.quantity}</strong>
            </div>
          </div>
        </div>`


import { sendRequest } from "./api.js";
import { IMAGES_PATH } from "./settings.js";

const id = new URLSearchParams(window.location.search).get("id");
let product = await sendRequest("products","GET","",`?id=eq.${id}`);

console.log(product)

const content =`<div class="product-details">
    <div class="product-image">
        <img src="${IMAGES_PATH}/${product[0].image}" alt="Laptop">
    </div>
    <div class="product-info">
        <span class="category">${product[0].category_id}</span>
        <h2>${product[0].name}</h2>
        <p class="description">
            ${product[0].description}
        </p>
        <div class="product-numbers">
            <div class="info-box">
                <span>$Price</span>
                <strong>${product[0].price} $</strong>
            </div>
            <div class="info-box">
                <span>Quantity</span>
                <strong>${product[0].quantity}</strong>
            </div>
        </div>
        
    </div>
</div>`

const mainDiv = document.getElementById("product-details");

mainDiv.innerHTML=content

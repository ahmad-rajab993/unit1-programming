import { products, IMAGES_PATH } from "./products.js";

let newContent = products.map((product) => {
  return `<div class="card">
        <img src="${IMAGES_PATH}/${product.image}" alt="Laptop" />
        <div class="meta">
          <span class="category">${product.category_id}</span>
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
mainDiv.innerHTML = newContent
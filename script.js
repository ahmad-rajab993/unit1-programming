import { sendRequest } from "./api.js";
import { IMAGES_PATH } from "./settings.js";


async function displayProducts() {
  const products = await sendRequest("products","GET");
  const categories = await sendRequest ("categories","GET");

  
  let content = products
    .map((product) => {
      const category = categories.find((cat) => cat.id === product.category_id);

      return `
    <div class="card" >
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
          <button class="view" onclick="window.location.href = './product.html?id=${product.id}'">View</button>
          <button class="edit light">Edit</button>
         
          <button  class="delete" data-product-id=${product.id} >Delete</button>
        </div>
      </div>
    `;
    }) 
.join("");
   
  let productDiv = document.getElementsByClassName("products")[0];
  productDiv.innerHTML = content;
}

await displayProducts();







const deleteButtons = document.querySelectorAll(".delete");

deleteButtons.forEach((btn) => {

  btn.addEventListener("click", (event) => {

    const ID =event.target.dataset.productId;
    sendRequest("products","DELETE","",`?id=eq.${ID}`)
    
    btn.closest(".card").remove();
  });
});



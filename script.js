// import {products} from "./products.js"
// console.log("Hello");
// console.log(products)
const URL = "https://zkagetwkjzzrzekipjli.supabase.co/rest/v1/"; // we have added /rest/v1
const KEY = "sb_publishable_XnJuy37vtJG8jxMVIEBmrg_7s-Yv3z5";

const requestOobject = {
  method: "GET",
  headers: {
    apikey: KEY,
  },
};


async function displayProducts() {
  const productsResponse = await fetch(URL + "products", requestOobject);
  const products = await productsResponse.json();

  const categoriesResponse = await fetch(URL + "categories", requestOobject);
  const categories = await categoriesResponse.json();
  // console.log(categories)

  const IMAGES_PATH = "./images";
  let productsDiv = products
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
          <button class="view">View</button>
          <button class="edit light">Edit</button>
         
          <button  class="delete" data-product-id=${product.id} >Delete</button>
        </div>
      </div>
    `;
    }) 
.join("");
   
  let productDiv = document.getElementsByClassName("products")[0];
  productDiv.innerHTML = productsDiv;
}
displayProducts();

const deleteBtn = document.querySelector(".delete");

async function deleteProduct(event, id) {
  const response = await fetch(`${URL}products?id=eq.${id}`, {
    method: "DELETE",
    headers: {
      apikey: KEY,
    },
  });
  if (response.ok) {
    displayProducts();
  } else {
    alert("failed to delete the product");
  }
  console.log(event.target);
}
window.deleteProduct = deleteProduct;

// const deleteButtons = document.querySelectorAll(".delete");

// deleteButtons.forEach((btn) => {
//   btn.addEventListener("click", (event) => {
//     console.log(event.currentTarget.dataset.id);
//   });
// });

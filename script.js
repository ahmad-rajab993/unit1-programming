import { sendRequest } from "./api.js";
import { IMAGES_PATH } from "./settings.js";


async function displayProducts() {
  const products = await sendRequest("products","GET");
  const categories = await sendRequest ("categories","GET");

  
  let content = products
    .map((product) => {
      const category = categories.find((cat) => cat.id === product.category_id);

      return `
    <div class="card" data-product-id=${product.id}>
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
          <button class="view"  onclick="window.location.href = './product.html?id=${product.id}'">View</button>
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

let isEditting =false;
let edittingId =undefined;
const addBtn= document.getElementById("open-modal");
const dialog=document.getElementById("productDialog");
const cancelBtn = document.getElementById("cancelProduct");
const categorySelect = document.getElementById("category");
const form = document.getElementById("productForm");
const formTitle =document.getElementById("formTitle");

addBtn.addEventListener("click",()=>{
  dialog.showModal();
  form.reset();
  edittingId =undefined;
  isEditting=false;
  formTitle.innerText="New Product";
}
)
cancelBtn.addEventListener("click",()=> dialog.close())

const categories = await sendRequest("categories","GET");
// console.log(categories)
categories.forEach((category)=>{
  categorySelect.add(new Option(category.name,category.id))
})


form.addEventListener('submit',async(event)=>{
  event.preventDefault();
  const product ={};

 product.name=document.getElementById("productName").value;
 product["category_id"]=document.getElementById("category").value;
 product["description"]=document.getElementById("description").value;
 product["price"]=document.getElementById("price").value;
 product["image"]=document.getElementById("image").value;
 product["quantity"]=document.getElementById("quantity").value;
 
 if (isEditting)
  await sendRequest("products","PATCH",JSON.stringify(product),`?id=eq.${edittingId}`)
else{

  await sendRequest("products","POST",JSON.stringify(product));
}
  
  dialog.close();
  window.location.reload();
})

const editButtons= document.querySelectorAll(".edit");
editButtons.forEach((btn)=> btn.addEventListener("click",async()=>{
  dialog.showModal()
  const id = btn.closest(".card").dataset.productId;
  // console.log(id)
  const products = await sendRequest("products","GET","",`?id=eq.${id}`)
const product =products[0];

document.getElementById("productName").value= product.name
document.getElementById("category").value= product["category_id"]
document.getElementById("description").value= product["description"]
 document.getElementById("price").value=product["price"]
 document.getElementById("image").value=product["image"]
 document.getElementById("quantity").value=product["quantity"]
isEditting=true;
edittingId=id;
formTitle.innerText="Edit Product";

})
)

// import {products} from "./products.js"
// console.log("Hello");
// console.log(products)
const URL="https://zkagetwkjzzrzekipjli.supabase.co/rest/v1/"; // we have added /rest/v1
const KEY="sb_publishable_XnJuy37vtJG8jxMVIEBmrg_7s-Yv3z5";

const requestOobject = {
   method:"GET",
    headers:{
        apikey:KEY
    }
};

const productsResponse = await fetch(URL+"products",requestOobject);
const products = await productsResponse.json();

const categoriesResponse = await fetch(URL+"categories",requestOobject);
const categories = await categoriesResponse.json();
// console.log(categories)

const IMAGES_PATH ="./images";
let productsDiv =products.map((product)=> {

    // const categoryId = product.category_id;
    // const category=categories.find((cat)=>cat.id===categoryId)
   
    const category=categories.find((cat)=>cat.id===product.category_id);
    // const categoryName = category.name
    return `
    <div class="card">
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
         
          <button class="delete" onclick= "deleteProduct(${product.id})">Delete</button>
        </div>
      </div>
    `}).join("")
 // https request // rest api
    
    // console.log(products)

let productDiv = document.getElementsByClassName("products")[0];
productDiv.innerHTML= productsDiv;


// database password 1122334455!!@@##$$

// const response = await fetch("https://jsonplaceholder.typicode.com/posts");
// // console.log(response);
// const data = await response.json();
// console.log(data);

// function deleteProduct(){
//    const card = document.getElementsByClassName('card')[0];
//            console.log(card)
//              card.remove();
// }

//  window.deleteProduct =deleteProduct;

//  window.deleteP =function (){
//    const card = document.getElementsByClassName('card')[0];
//            console.log(card)
//              card.remove();
// };

const deleteBtn = document.querySelector(".delete");
// console.log(deleteBtn)


// function deleteProduct(){
//    const card = document.getElementsByClassName('card')[0];
//            console.log(card)
//              card.remove();
// }
// deleteBtn.onclick =deleteProduct;


// deleteBtn.onclick =()=>{
//    const card = document.getElementsByClassName('card')[0];
//            console.log(card)
//              card.remove();
//             }

// deleteBtn.onclick= ()=>console.log("deleted");
// function deleteProduct(){
//    const card = document.getElementsByClassName('card')[0];
//            console.log(card)
//              card.remove();
// }
// deleteBtn.addEventListener('click',deleteProduct);
// deleteBtn.addEventListener('click',()=>{
//    const card = document.getElementsByClassName('card')[0];
//            console.log(card)
//              card.remove();
// });

// deleteBtn.addEventListener('click',()=> console.log('deleted'))
// deleteBtn.addEventListener('click',()=> window.alert("you have deleted product") )


async function deleteProduct(id){
  const response = await fetch(`${URL}products?id=eq.${id}`,{
   method:"DELETE",
    headers:{
        apikey:KEY
    }});

console.log(response);
}
window.deleteProduct=deleteProduct; 

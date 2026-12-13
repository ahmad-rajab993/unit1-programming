
// let newP = document.createElement("p");
// newP.innerText = "new P"
// productDiv.append(newP)

// productDiv.innerHTML = `
// <div class="card">
//         <img src="./images/watch.jpg" alt="" />
//         <h2>Watch</h2>
//         <p>smart watch with big battery</p>
//         <button>Add to Cart</button>
//       </div>
//        <div class="card">
//         <img src="./images/tablet.jpg" alt="" />
//         <h2>tablet</h2>
//         <p>a very good tablet</p>
//         <button>Add to Cart</button>
//       </div>
// `
import {products} from "./products.js"



let productsDiv =products.map((el)=> {
    return `
   
     <div class="card">
        <img src="${el.image}" alt="" />
        <h2>${el.name}</h2>
        <p>${el.price} $</p>
        ${el.isAvailable?` <button>Add to Cart</button>` :""}
       
      </div>
      `
}).join("")

let productDiv = document.getElementsByClassName("products")[0];
productDiv.innerHTML= productsDiv;
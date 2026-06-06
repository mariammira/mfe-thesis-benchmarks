import faker from 'faker';
import {store} from "container/store";
let products = '';

for (let i = 0; i < 5; i++) {
  const name = faker.commerce.productName();
  products += `<div id="productContainer" style="margin:10px"> ${name}
  <button data-user-id="${i}" data-role="${name}" id="selectProduct${i}"> Add To Cart </button>
  </div>`;
}

document.querySelector('#dev-products').innerHTML = products;
function handleProductClick(event){
    const  emitTimestamp = performance.now();
    store.dispatch({
      type: "ADD_TO_CART",
      payload: { id: 1,
                 name: event.currentTarget.dataset.role,
                 price:faker.random.number() ,
                 emitTimestamp:emitTimestamp
                }
    });
    console.log("store fired")
}
const buttons = document.querySelectorAll('#productContainer button');
buttons.forEach(btn=>btn.addEventListener('click', handleProductClick));

   
   
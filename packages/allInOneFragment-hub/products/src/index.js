import faker from 'faker';
import {store} from "container/store";

let products = '';

for (let i = 1; i < 6; i++) {
  const name = faker.commerce.productName();
  products += `<div id="productContainer" style="margin:10px"> ${name}
  <button data-product-id="${i}" data-role="${name}" id="selectProduct${i}"> Add To Cart </button>
  
  </div>`;
}

document.querySelector('#dev-products').innerHTML = 
    `<button  id="multipuleClicks" > Add First Item multipule times  </button>`
    +products;

//shared worker part 
const worker = new SharedWorker(new URL('/shared-worker.js', window.location.origin));
worker.port.onmessage = (event) => {
  console.log("Fragment received from Worker:", event.data);
  // Update your React/Vue/JS state here
};
document.getElementById("multipuleClicks").onclick = function () {

     const button2 = document.getElementById("selectProduct2") ;
     const clickNumber =100
for (let i = 0; i < clickNumber; i++) {
     handleProductClick( { 
                    id: 3,
                    name: 'mira', 
                    emitTimestamp:performance.now(),
                    operation:'add' 
                  })
    // button2.click();
    }
};
  const iframe = document.querySelector('#mfe-bridge');

function sendMessage  (data) {
  worker.port.postMessage({
    sender: 'PRODUCT_MFE',
    content: data
  });
};

worker.port.start();

function handleProductClick(event){
// function handleProductClick(product){
  console.log('product click',event, event.currentTarget.dataset);
  
  const product = { 
                    id: event.currentTarget.dataset.productId,
                    name: event.currentTarget.dataset.role, 
                    emitTimestamp:performance.now(),
                    operation:'add' 
                  };
 const clickNumber =1000
for (let i = 0; i < clickNumber; i++) {
  //Option 1 : send with shared worker
  worker.port.postMessage({
    sender: 'PRODUCT_MFE',
    content: product
  });


  //Option 2 : send with custom Event
  window.dispatchEvent(
    new CustomEvent("update-event", {detail:{key:'cart', payload:product}})
  );

  //Option 3 : send by postMessage to iframe
  iframe.contentWindow.postMessage({
    type:'STATE_UPDATE' ,
    key:'cart',
    payload:product,
    needsCustomAction:true
  },'*')

  //Option 4 : redux 
  store.dispatch({
        type: "ADD_TO_CART",
        payload: product
      });
    }
}
const buttons = document.querySelectorAll('#productContainer button');
buttons.forEach(btn=>btn.addEventListener('click', handleProductClick));





  //send by Broadcastchaneel
  // const channel2 = new BroadcastChannel("SO-fragment-iframe-communication");
  // channel2.postMessage({ type: "external", key:'cart', payload:product});


   
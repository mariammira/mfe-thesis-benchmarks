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

//shared worker part 
const worker = new SharedWorker(new URL('/shared-worker.js', window.location.origin));
worker.port.onmessage = (event) => {
  console.log("Fragment received from Worker:", event.data);
  // Update your React/Vue/JS state here
};

function sendMessage  (data) {
  worker.port.postMessage({
    sender: 'PRODUCT_MFE',
    content: data
  });
};

worker.port.start();

function handleProductClick(event){

  console.log('product click',event);
  
  const product = { id: 1,name: event.currentTarget.dataset.role, emitTimestamp:performance.now(),operation:'add' };
 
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
  const iframe = document.querySelector('#mfe-bridge');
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
const buttons = document.querySelectorAll('#productContainer button');
buttons.forEach(btn=>btn.addEventListener('click', handleProductClick));





  //send by Broadcastchaneel
  // const channel2 = new BroadcastChannel("SO-fragment-iframe-communication");
  // channel2.postMessage({ type: "external", key:'cart', payload:product});


   
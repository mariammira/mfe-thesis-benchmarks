import faker from 'faker';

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

function handleProductClick(event){
  console.log('product click',event, event.currentTarget.dataset);
  
  const product = { 
                    id: event.currentTarget.dataset.productId,
                    name: event.currentTarget.dataset.role, 
                    emitTimestamp:performance.now(),
                    operation:'add' 
                  };
 const clickNumber =1000
for (let i = 0; i < clickNumber; i++) {
  

  //Option 3 : send by postMessage to iframe
  iframe.contentWindow.postMessage({
    type:'STATE_UPDATE' ,
    key:'cart',
    payload:product,
    needsCustomAction:true
  },'*')

}
}
const buttons = document.querySelectorAll('#productContainer button');
buttons.forEach(btn=>btn.addEventListener('click', handleProductClick));


   
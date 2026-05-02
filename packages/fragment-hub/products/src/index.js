import faker from 'faker';

let products = '';

for (let i = 0; i < 5; i++) {
  const name = faker.commerce.productName();
  products += `<div id="productContainer" style="margin:10px"> ${name}
  <button data-user-id="${i}" data-role="${name}" id="selectProduct${i}"> Add To Cart </button>
  </div>`;
}

document.querySelector('#dev-products').innerHTML = products;
function handleProductClick(event){

}
const buttons = document.querySelectorAll('#productContainer button');
buttons.forEach(btn=>btn.addEventListener('click', handleProductClick));


   
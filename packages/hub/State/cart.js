// import './../configuration.js';
import { stateBuffer } from './../configuration.js';
export function handleCart(payload){
    if (payload.operation === 'add')addToCart(payload);
    else if (payload.operation === 'remove')removeFromCart(payload);
}

function addToCart(payload){
    if(stateBuffer.cart)stateBuffer.cart.push(payload);
    else stateBuffer.cart=[payload];
}

function removeFromCart(payload){
    
}

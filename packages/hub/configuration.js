export const supportCrossTab = true;
export const stateBuffer = {};
export const trustedOrigins = [
    "http://localhost:8080", 
        ];
export const myId = 'mfe-bridge';
export const targets = ['IFRAME_B']; // A only cares about these two
export const connections = {};
import { handleCart } from './State/cart.js';
export const actions = {
        'cart': handleCart
    };
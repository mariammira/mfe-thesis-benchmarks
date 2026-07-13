import { createStore } from "redux";

const initialState = {
  cart: []
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_TO_CART":
      return {
        ...state,
        cart: [...state.cart, action.payload]
      };
    default:
      return state;
  }
}


export const store = createStore(reducer);
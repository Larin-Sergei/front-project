import { createSlice } from '@reduxjs/toolkit';

const loadCart = () => {
  try {
    const savedCart = localStorage.getItem('garden_cart');
    const data = savedCart ? JSON.parse(savedCart) : [];

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

const addProduct = (state, product, quantity) => {
  const existingItem = state.items.find(
    (item) => item.id === product.id
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    state.items.push({
      ...product,
      quantity,
    });
  }
};

const cartSlice = createSlice({
  name: 'cart',

  initialState: {
    items: loadCart(),
  },

  reducers: {
    addToCart: (state, action) => {
      addProduct(state, action.payload, 1);
    },

    addToCartQuantity: (state, action) => {
      const { product, quantity } = action.payload;

      if (
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        return;
      }

      addProduct(state, product, quantity);
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    increaseQuantity: (state, action) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) {
        item.quantity += 1;
      }
    },

    decreaseQuantity: (state, action) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  addToCartQuantity,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

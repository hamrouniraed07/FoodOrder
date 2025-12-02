// src/redux/slices/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const cartFromStorage = localStorage.getItem('cart')
  ? JSON.parse(localStorage.getItem('cart'))
  : { items: [], restaurant: null };

const cartSlice = createSlice({
  name: 'cart',
  initialState: cartFromStorage,
  reducers: {
    addToCart: (state, action) => {
      const { meal, quantity = 1 } = action.payload;

      // Vérifier si le restaurant est différent
      if (state.restaurant && state.restaurant._id !== meal.restaurant._id) {
        toast.warning('Vous ne pouvez commander que dans un seul restaurant à la fois');
        return;
      }

      // Définir le restaurant si c'est le premier item
      if (!state.restaurant) {
        state.restaurant = meal.restaurant;
      }

      // Vérifier si l'item existe déjà
      const existingItem = state.items.find(item => item._id === meal._id);

      if (existingItem) {
        existingItem.quantity += quantity;
        toast.success(`Quantité mise à jour: ${meal.name}`);
      } else {
        state.items.push({ ...meal, quantity });
        toast.success(`${meal.name} ajouté au panier`);
      }

      localStorage.setItem('cart', JSON.stringify(state));
    },

    removeFromCart: (state, action) => {
      const mealId = action.payload;
      state.items = state.items.filter(item => item._id !== mealId);

      // Si le panier est vide, réinitialiser le restaurant
      if (state.items.length === 0) {
        state.restaurant = null;
      }

      localStorage.setItem('cart', JSON.stringify(state));
      toast.info('Article retiré du panier');
    },

    updateQuantity: (state, action) => {
      const { mealId, quantity } = action.payload;
      const item = state.items.find(item => item._id === mealId);

      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(item => item._id !== mealId);
          toast.info('Article retiré du panier');
        } else {
          item.quantity = quantity;
        }
      }

      // Si le panier est vide, réinitialiser le restaurant
      if (state.items.length === 0) {
        state.restaurant = null;
      }

      localStorage.setItem('cart', JSON.stringify(state));
    },

    clearCart: (state) => {
      state.items = [];
      state.restaurant = null;
      localStorage.removeItem('cart');
      toast.success('Panier vidé');
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;

// Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectCartRestaurant = (state) => state.cart.restaurant;
export const selectCartTotal = (state) =>
  state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0);
export const selectCartItemsCount = (state) =>
  state.cart.items.reduce((count, item) => count + item.quantity, 0);

export default cartSlice.reducer;
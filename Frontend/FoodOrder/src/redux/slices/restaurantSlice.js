// src/redux/slices/restaurantSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = '/api/restaurants';

export const fetchRestaurants = createAsyncThunk(
  'restaurants/fetchAll',
  async (params = {}) => {
    const { data } = await axios.get(API_URL, { params });
    return data;
  }
);

export const fetchRestaurantById = createAsyncThunk(
  'restaurants/fetchById',
  async (id) => {
    const { data } = await axios.get(`${API_URL}/${id}`);
    return data.restaurant;
  }
);

const restaurantSlice = createSlice({
  name: 'restaurants',
  initialState: {
    list: [],
    currentRestaurant: null,
    isLoading: false,
    isError: false,
    message: '',
    total: 0,
    currentPage: 1,
    totalPages: 1,
  },
  reducers: {
    resetCurrentRestaurant: (state) => {
      state.currentRestaurant = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRestaurants.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchRestaurants.fulfilled, (state, action) => {
        state.isLoading = false;
        state.list = action.payload.restaurants;
        state.total = action.payload.total;
        state.currentPage = action.payload.currentPage;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchRestaurants.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.error.message;
      })
      .addCase(fetchRestaurantById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchRestaurantById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentRestaurant = action.payload;
      })
      .addCase(fetchRestaurantById.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.error.message;
      });
  },
});

export const { resetCurrentRestaurant } = restaurantSlice.actions;
export default restaurantSlice.reducer;
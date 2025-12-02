// src/redux/slices/mealSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = '/api/meals';

export const fetchMeals = createAsyncThunk(
  'meals/fetchAll',
  async (params = {}) => {
    const { data } = await axios.get(API_URL, { params });
    return data;
  }
);

export const fetchPopularMeals = createAsyncThunk(
  'meals/fetchPopular',
  async () => {
    const { data } = await axios.get(`${API_URL}/popular`);
    return data.meals;
  }
);

const mealSlice = createSlice({
  name: 'meals',
  initialState: {
    list: [],
    popularMeals: [],
    isLoading: false,
    isError: false,
    message: '',
    total: 0,
    currentPage: 1,
    totalPages: 1,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMeals.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchMeals.fulfilled, (state, action) => {
        state.isLoading = false;
        state.list = action.payload.meals;
        state.total = action.payload.total;
        state.currentPage = action.payload.currentPage;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchMeals.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.error.message;
      })
      .addCase(fetchPopularMeals.fulfilled, (state, action) => {
        state.popularMeals = action.payload;
      });
  },
});

export default mealSlice.reducer;
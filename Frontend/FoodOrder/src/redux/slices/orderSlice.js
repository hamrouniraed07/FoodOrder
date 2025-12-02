// src/redux/slices/orderSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_URL = '/api/orders';

export const createOrder = createAsyncThunk(
  'orders/create',
  async (orderData, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.token;
      const { data } = await axios.post(API_URL, orderData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Commande créée avec succès !');
      return data.order;
    } catch (error) {
      const message = error.response?.data?.message || 'Erreur lors de la création';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const fetchMyOrders = createAsyncThunk(
  'orders/fetchMy',
  async (params = {}, { getState }) => {
    const token = getState().auth.token;
    const { data } = await axios.get(`${API_URL}/my-orders`, {
      params,
      headers: { Authorization: `Bearer ${token}` }
    });
    return data;
  }
);

export const fetchOrderById = createAsyncThunk(
  'orders/fetchById',
  async (id, { getState }) => {
    const token = getState().auth.token;
    const { data } = await axios.get(`${API_URL}/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return data.order;
  }
);

export const cancelOrder = createAsyncThunk(
  'orders/cancel',
  async ({ id, reason }, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.token;
      const { data } = await axios.put(
        `${API_URL}/${id}/cancel`,
        { reason },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('Commande annulée');
      return data.order;
    } catch (error) {
      const message = error.response?.data?.message || 'Erreur';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    list: [],
    currentOrder: null,
    isLoading: false,
    isError: false,
    isSuccess: false,
    message: '',
    total: 0,
    currentPage: 1,
    totalPages: 1,
  },
  reducers: {
    resetOrderState: (state) => {
      state.isLoading = false;
      state.isError = false;
      state.isSuccess = false;
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.currentOrder = action.payload;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(fetchMyOrders.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchMyOrders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.list = action.payload.orders;
        state.total = action.payload.total;
        state.currentPage = action.payload.currentPage;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchOrderById.fulfilled, (state, action) => {
        state.currentOrder = action.payload;
      })
      .addCase(cancelOrder.fulfilled, (state, action) => {
        state.currentOrder = action.payload;
        state.list = state.list.map(order =>
          order._id === action.payload._id ? action.payload : order
        );
      });
  },
});

export const { resetOrderState } = orderSlice.actions;
export default orderSlice.reducer;
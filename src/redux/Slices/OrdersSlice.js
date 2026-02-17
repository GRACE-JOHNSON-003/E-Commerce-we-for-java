import { createSlice } from "@reduxjs/toolkit";

const OrdersSlice = createSlice({
  name: "orders",
  initialState: {
    list: [],
  },
  reducers: {
    addOrder: (state, action) => {
      state.list.unshift(action.payload); // newest first
    },
    setOrders: (state, action) => {
      state.list = action.payload;
    },
  },
});

export const { addOrder, setOrders } = OrdersSlice.actions;
export default OrdersSlice.reducer;

import { configureStore } from "@reduxjs/toolkit";
import { reducers } from "./Slices/CartSlice";
import authReducer from "./Slices/AuthSlice";
import ordersReducer from "./Slices/OrdersSlice";

export const store = configureStore({
    reducer: {
        ...reducers,
        auth: authReducer,
        orders: ordersReducer,
    },
});

import { createSlice } from "@reduxjs/toolkit";

const AuthSlice = createSlice({
    name: "auth",
    initialState: {
        isAuthenticated: false,
        user: null,
    },
    reducers: {
        login: (state, action) => {
            state.isAuthenticated = true;
            state.user = action.payload;
            // Store in localStorage for persistence
            localStorage.setItem("user", JSON.stringify(action.payload));
            localStorage.setItem("isAuthenticated", "true");
        },
        logout: (state) => {
            state.isAuthenticated = false;
            state.user = null;
            localStorage.removeItem("user");
            localStorage.removeItem("isAuthenticated");
        },
        initializeAuth: (state) => {
            const storedAuth = localStorage.getItem("isAuthenticated");
            const storedUser = localStorage.getItem("user");
            if (storedAuth === "true" && storedUser) {
                state.isAuthenticated = true;
                state.user = JSON.parse(storedUser);
            }
        },
    },
});

export const { login, logout, initializeAuth } = AuthSlice.actions;
export default AuthSlice.reducer;

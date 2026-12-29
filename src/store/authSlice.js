
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Demo citizen credentials
const DEMO_MOBILE = "9000000001";
const DEMO_PASSWORD = "demo123";

// Restore saved login when the application starts
const getSavedUser = () => {
    try {
        const savedUser =
            localStorage.getItem("fixproof_user") ||
            sessionStorage.getItem("fixproof_user");

        return savedUser ? JSON.parse(savedUser) : null;
    } catch {
        localStorage.removeItem("fixproof_user");
        sessionStorage.removeItem("fixproof_user");
        return null;
    }
};

// Frontend-only demo login
export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async ({ mobile, password, rememberMe }, { rejectWithValue }) => {
        await new Promise((resolve) => setTimeout(resolve, 700));

        if (!mobile || !password) {
            return rejectWithValue("Please enter mobile number and password.");
        }

        if (mobile !== DEMO_MOBILE || password !== DEMO_PASSWORD) {
            return rejectWithValue("Invalid mobile number or password.");
        }

        const user = {
            id: "USR001",
            name: "Demo Citizen",
            mobile: DEMO_MOBILE,
            role: "citizen",
        };

        // Clear previous session
        localStorage.removeItem("fixproof_user");
        sessionStorage.removeItem("fixproof_user");

        // Remember me controls persistence duration
        const storage = rememberMe ? localStorage : sessionStorage;
        storage.setItem("fixproof_user", JSON.stringify(user));

        return user;
    }
);

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: getSavedUser(),
        isAuthenticated: Boolean(getSavedUser()),
        loading: false,
        error: null,
    },
    reducers: {
        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.error = null;

            localStorage.removeItem("fixproof_user");
            sessionStorage.removeItem("fixproof_user");
        },
        clearAuthError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.isAuthenticated = true;
                state.error = null;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Login failed. Please try again.";
            });
    },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;

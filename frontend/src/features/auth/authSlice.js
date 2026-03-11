import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../app/axiosConfig";

// ==================== ASYNC THUNKS ====================

// Login with email/password
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axios.post("/auth/login", credentials);
      localStorage.setItem("token", response.data.token);
      return response.data; // expects { user, token }
    } catch (err) {
      return rejectWithValue(err.response?.data || "Login failed");
    }
  }
);

// Register new user
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post("/auth/register", userData);
      // store token if returned by API (optional)
      if (response.data?.token) {
        localStorage.setItem("token", response.data.token);
      }
      return response.data; // expects { user, token }
    } catch (err) {
      return rejectWithValue(err.response?.data || "Registration failed");
    }
  }
);

// Google login
export const googleLogin = createAsyncThunk(
  "auth/googleLogin",
  async (tokenId, { rejectWithValue }) => {
    try {
      const response = await axios.post("/auth/google", { tokenId });
      localStorage.setItem("token", response.data.token);
      return response.data; // expects { user, token }
    } catch (err) {
      return rejectWithValue(err.response?.data || "Google login failed");
    }
  }
);

// Fetch current user using token stored in localStorage
export const fetchCurrentUser = createAsyncThunk(
  "auth/fetchCurrentUser",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("/auth/me");
      return response.data; // expects { user, ... }
    } catch (err) {
      localStorage.removeItem("token");
      return rejectWithValue(err.response?.data || "Failed to fetch user");
    }
  }
);

// Logout user
export const logoutUser = createAsyncThunk("auth/logoutUser", async () => {
  localStorage.removeItem("token");
  return null;
});

// ==================== SLICE ====================
// const authSlice = createSlice({
//   name: "auth",
//   initialState: {
//     user: null,
//     token: localStorage.getItem("token") || null,
//     loading: !!localStorage.getItem("token"),
//     error: null,
//   },
//   reducers: {
//     // Manually set/update user if needed
//     setUser: (state, action) => {
//       state.user = action.payload;
//     },
//   },
//   extraReducers: (builder) => {
//     // ---------------- LOGIN ----------------
//     builder.addCase(loginUser.pending, (state) => {
//       state.loading = true;
//       state.error = null;
//     });
//     builder.addCase(loginUser.fulfilled, (state, action) => {
//       state.loading = false;
//       state.user = action.payload.user;
//       state.token = action.payload.token;
//     });
//     builder.addCase(loginUser.rejected, (state, action) => {
//       state.loading = false;
//       state.error = action.payload;
//     });

//     // ---------------- REGISTER ----------------
//     builder.addCase(registerUser.pending, (state) => {
//       state.loading = true;
//       state.error = null;
//     });
//     builder.addCase(registerUser.fulfilled, (state) => {
//       state.loading = false;
//       state.error = null;
//       // ✅ Do NOT set user here
//       // This ensures user stays on register page after registering
//     });
//     builder.addCase(registerUser.rejected, (state, action) => {
//       state.loading = false;
//       state.error = action.payload;
//     });

//     // ---------------- GOOGLE LOGIN ----------------
//     builder.addCase(googleLogin.pending, (state) => {
//       state.loading = true;
//       state.error = null;
//     });
//     builder.addCase(googleLogin.fulfilled, (state, action) => {
//       state.loading = false;
//       state.user = action.payload.user;
//       state.token = action.payload.token;
//     });
//     builder.addCase(googleLogin.rejected, (state, action) => {
//       state.loading = false;
//       state.error = action.payload;
//     });

//     // ---------------- FETCH CURRENT USER ----------------
//     builder.addCase(fetchCurrentUser.pending, (state) => {
//       state.loading = true;
//       state.error = null;
//     });
//     builder.addCase(fetchCurrentUser.fulfilled, (state, action) => {
//       state.loading = false;
//       state.user = action.payload.user || action.payload;
//     });
//     builder.addCase(fetchCurrentUser.rejected, (state, action) => {
//       state.loading = false;
//       state.user = null;
//       state.token = null;
//       state.error = action.payload;
//     });

//     // ---------------- LOGOUT ----------------
//     builder.addCase(logoutUser.fulfilled, (state) => {
//       state.user = null;
//       state.token = null;
//       state.loading = false;
//       state.error = null;
//     });
//   },
// });

// // Export setUser action
// export const { setUser } = authSlice.actions;

// // Export reducer
// export default authSlice.reducer;

// ==================== SLICE ====================
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: localStorage.getItem("token") || null,
    loading: !!localStorage.getItem("token"),
    error: null,
  },
  reducers: {
    // Manually set/update user if needed
    setUser: (state, action) => {
      // ✅ Ensure user is always an object, not array
      state.user = Array.isArray(action.payload) ? action.payload[0] : action.payload;
    },
  },
  extraReducers: (builder) => {
    // ---------------- LOGIN ----------------
    builder.addCase(loginUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.loading = false;
      // Ensure object
      state.user = Array.isArray(action.payload.user) ? action.payload.user[0] : action.payload.user;
      state.token = action.payload.token;
    });
    builder.addCase(loginUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // ---------------- REGISTER ----------------
    builder.addCase(registerUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(registerUser.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
    });
    builder.addCase(registerUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // ---------------- GOOGLE LOGIN ----------------
    builder.addCase(googleLogin.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(googleLogin.fulfilled, (state, action) => {
      state.loading = false;
      state.user = Array.isArray(action.payload.user) ? action.payload.user[0] : action.payload.user;
      state.token = action.payload.token;
    });
    builder.addCase(googleLogin.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // ---------------- FETCH CURRENT USER ----------------
    builder.addCase(fetchCurrentUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchCurrentUser.fulfilled, (state, action) => {
      state.loading = false;
      // Ensure object
      const payloadUser = action.payload.user || action.payload;
      state.user = Array.isArray(payloadUser) ? payloadUser[0] : payloadUser;
    });
    builder.addCase(fetchCurrentUser.rejected, (state, action) => {
      state.loading = false;
      state.user = null;
      state.token = null;
      state.error = action.payload;
    });

    // ---------------- LOGOUT ----------------
    builder.addCase(logoutUser.fulfilled, (state) => {
      state.user = null;
      state.token = null;
      state.loading = false;
      state.error = null;
    });
  },
});




export const { setUser } = authSlice.actions;

// Export reducer
export default authSlice.reducer;
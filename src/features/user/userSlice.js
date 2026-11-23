import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { themes } from "../../utils/themes";
import api from "../../lib/axios";

export const checkAuth = createAsyncThunk(
  "user/checkAuth",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/auth/me");
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.status);
    }
  },
);

const getSavedTheme = () => {
  const savedTheme = localStorage.getItem("theme");

  return themes.some((theme) => theme.name === savedTheme)
    ? savedTheme
    : themes[0].name;
};

const initialState = {
  currentUser: null,
  authStatus: "loading",
  theme: getSavedTheme(),
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    loginUser: (state, action) => {
      state.currentUser = action.payload;
      state.authStatus = "authenticated";
    },

    logoutUser: (state) => {
      state.currentUser = null;
      state.authStatus = "unauthenticated";
    },

    goToNextTheme: (state) => {
      const currentThemeIndex = themes.findIndex((t) => t.name === state.theme);

      const nextThemeIndex = (currentThemeIndex + 1) % themes.length;

      state.theme = themes[nextThemeIndex].name;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkAuth.pending, (state) => {
        state.authStatus = "loading";
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.currentUser = action.payload;
        state.authStatus = "authenticated";
      })
      .addCase(checkAuth.rejected, (state, action) => {
        state.currentUser = null;

        if (action.payload === 401) {
          state.authStatus = "unauthenticated";
        } else {
          state.authStatus = "error";
        }
      });
  },
});

export const { loginUser, logoutUser, goToNextTheme } = userSlice.actions;

export default userSlice.reducer;

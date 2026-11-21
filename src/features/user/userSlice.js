import { createSlice } from "@reduxjs/toolkit";
import { themes } from "../../utils/themes";

const getSavedTheme = () => {
  const savedTheme = localStorage.getItem("theme");

  return themes.some((theme) => theme.name === savedTheme)
    ? savedTheme
    : themes[0].name;
};

const initialState = {
  currentUser: null,
  authStatus: "idle",
  theme: getSavedTheme(),
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setAuthLoading: (state) => {
      state.authStatus = "loading";
    },

    setAuthError: (state) => {
      state.authStatus = "error";
    },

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
});

export const {
  setAuthLoading,
  setAuthError,
  loginUser,
  logoutUser,
  goToNextTheme,
} = userSlice.actions;

export default userSlice.reducer;

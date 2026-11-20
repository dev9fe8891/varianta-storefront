import { createSlice } from "@reduxjs/toolkit";
import { themes } from "../../utils/themes";

const getSavedTheme = () => {
  const savedTheme = localStorage.getItem("theme");

  return themes.some((theme) => theme.name === savedTheme)
    ? savedTheme
    : themes[0].name;
};

const initialState = {
  currentUser: { name: "arash", email: "arash@gmail.com" },
  theme: getSavedTheme(),
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    loginUser: (state, action) => {},
    logoutUser: (state) => {
      state.currentUser = null;
    },
    goToNextTheme: (state) => {
      const currentThemeIndex = themes.findIndex((t) => t.name === state.theme);
      const nextThemeIndex = (currentThemeIndex + 1) % themes.length;
      state.theme = themes[nextThemeIndex].name;
    },
  },
});

export const { loginUser, logoutUser, goToNextTheme } = userSlice.actions;

export default userSlice.reducer;

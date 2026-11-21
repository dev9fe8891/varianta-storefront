import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import {
  AboutPage,
  CartPage,
  CheckoutPage,
  ErrorPage,
  HomePage,
  LoginPage,
  OrdersPage,
  ProductsPage,
  RegisterPage,
  SingleProductPage,
} from "./pages";

import { ErrorElement } from "./components";

import { loader as HomePageLoader } from "./pages/HomePage";
import { loader as SingleProductPageLoader } from "./pages/SingleProductPage";
import { loader as ProductsPageLoader } from "./pages/ProductsPage";
import { loader as CartPageLoader } from "./pages/CartPage";

import { action as RegisterPageAction } from "./pages/RegisterPage";
import { action as LoginPageAction } from "./pages/LoginPage";

import api from "./lib/axios";
import { store } from "./store";
import {
  loginUser,
  logoutUser,
  setAuthLoading,
} from "./features/user/userSlice";

export const authLoader = async () => {
  const { authStatus } = store.getState().user;

  if (authStatus !== "idle") return null;

  store.dispatch(setAuthLoading());

  try {
    const response = await api.get("/auth/me");
    store.dispatch(loginUser(response.data));
  } catch (error) {
    if (error.response?.status === 401) {
      store.dispatch(logoutUser());
    } else {
      store.dispatch(setAuthError());
    }
  }

  return null;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    loader: authLoader,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
        errorElement: <ErrorElement />,
        loader: HomePageLoader,
      },
      { path: "about", element: <AboutPage /> },
      {
        path: "products",
        element: <ProductsPage />,
        loader: ProductsPageLoader,
      },
      {
        path: "products/:id",
        element: <SingleProductPage />,
        loader: SingleProductPageLoader,
      },
      { path: "cart", element: <CartPage />, loader: CartPageLoader },
      { path: "checkout", element: <CheckoutPage /> },
      { path: "orders", element: <OrdersPage /> },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
    errorElement: <ErrorPage />,
    action: LoginPageAction,
  },
  {
    path: "/register",
    element: <RegisterPage />,
    errorElement: <ErrorPage />,
    action: RegisterPageAction,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;

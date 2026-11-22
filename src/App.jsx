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
import { useDispatch } from "react-redux";
import { checkAuth } from "./features/user/userSlice";
import { useEffect } from "react";
import ProtectedLayout from "./layouts/ProtectedLayout";
import GuestLayout from "./layouts/GuestLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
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
      {
        element: <ProtectedLayout />,
        children: [
          { path: "checkout", element: <CheckoutPage /> },
          { path: "orders", element: <OrdersPage /> },
        ],
      },
    ],
  },
  {
    element: <GuestLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
        action: LoginPageAction,
      },
      {
        path: "/register",
        element: <RegisterPage />,
        action: RegisterPageAction,
      },
    ],
  },
]);

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  return <RouterProvider router={router} />;
}

export default App;

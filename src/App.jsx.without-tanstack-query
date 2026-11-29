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
import { action as RegisterPageAction } from "./pages/RegisterPage";
import { action as LoginPageAction } from "./pages/LoginPage";
import { useDispatch } from "react-redux";
import { checkAuth } from "./features/user/userSlice";
import { useEffect } from "react";
import ProtectedLayout from "./layouts/ProtectedLayout";
import GuestLayout from "./layouts/GuestLayout";
import { cartLoader } from "./loaders/cartLoader";
import { action as CheckoutPageAction } from "./components/ShippingForm";
import { loader as OrdersPageLoader } from "./pages/OrdersPage";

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
      { path: "cart", element: <CartPage />, loader: cartLoader },
      {
        element: <ProtectedLayout />,
        children: [
          {
            path: "checkout",
            element: <CheckoutPage />,
            loader: cartLoader,
            action: CheckoutPageAction,
          },
          { path: "orders", element: <OrdersPage />, loader: OrdersPageLoader },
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

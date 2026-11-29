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
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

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
        loader: HomePageLoader(queryClient),
      },
      { path: "about", element: <AboutPage /> },
      {
        path: "products",
        element: <ProductsPage />,
        loader: ProductsPageLoader(queryClient),
      },
      {
        path: "products/:id",
        element: <SingleProductPage />,
        loader: SingleProductPageLoader(queryClient),
      },
      { path: "cart", element: <CartPage />, loader: cartLoader(queryClient) },
      {
        element: <ProtectedLayout />,
        children: [
          {
            path: "checkout",
            element: <CheckoutPage />,
            loader: cartLoader(queryClient),
            action: CheckoutPageAction(queryClient),
          },
          {
            path: "orders",
            element: <OrdersPage />,
            loader: OrdersPageLoader(queryClient),
          },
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

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;

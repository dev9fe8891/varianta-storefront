import { redirect, useLoaderData } from "react-router-dom";
import { toast } from "react-toastify";

import { OrdersTable, PaginationWithEllipsis } from "../components";
import { store } from "../store";
import { logoutUser } from "../features/user/userSlice";
import api from "../lib/axios";

export const loader = async ({ request }) => {
  const params = Object.fromEntries(new URL(request.url).searchParams);

  try {
    const response = await api.get("/orders", { params });

    return {
      orders: response.data.data,
      pagination: response.data.pagination,
      params,
    };
  } catch (error) {
    const status = error.response?.status;
    const message =
      error.response?.data?.message || "Unable to load your orders.";

    if (status === 401) {
      store.dispatch(logoutUser());

      toast.error("Your session has expired. Please log in again.");

      return redirect("/login");
    }

    toast.error(message);

    throw error;
  }
};

function OrdersPage() {
  const { orders, pagination } = useLoaderData();

  return (
    <>
      <div>
        {pagination.total} order
        {pagination.total !== 1 && "s"}
      </div>

      {orders.length === 0 ? (
        <div>No orders found</div>
      ) : (
        <OrdersTable orders={orders} />
      )}

      <PaginationWithEllipsis />
    </>
  );
}

export default OrdersPage;

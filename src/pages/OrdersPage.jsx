import { redirect, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { OrdersTable, PaginationWithEllipsis } from "../components";
import { store } from "../store";
import { logoutUser } from "../features/user/userSlice";
import { ordersQuery } from "../queries/orders";
import { clearCart } from "../features/cart/cartSlice";

export const loader =
  (queryClient) =>
  async ({ request }) => {
    const params = Object.fromEntries(new URL(request.url).searchParams);

    try {
      await queryClient.ensureQueryData(ordersQuery(params));
      return null;
    } catch (error) {
      const status = error.response?.status;
      const errorMessage =
        error.response?.data?.message || "Unable to load your orders.";

      if (status === 401) {
        store.dispatch(logoutUser());
        store.dispatch(clearCart());

        queryClient.removeQueries({
          queryKey: ["orders"],
        });

        toast.error("Your session has expired. Please log in again.");

        return redirect("/login");
      }

      toast.error(errorMessage);
      throw error;
    }
  };

function OrdersPage() {
  const [searchParams] = useSearchParams();
  const params = Object.fromEntries(searchParams);

  const { data: ordersResponse } = useQuery(ordersQuery(params));

  const { data: orders, pagination } = ordersResponse;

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

      <PaginationWithEllipsis pagination={pagination} />
    </>
  );
}

export default OrdersPage;

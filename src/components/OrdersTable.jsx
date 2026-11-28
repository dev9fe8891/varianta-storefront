import { formatPrice } from "../utils";

function OrdersTable({ orders }) {
  const formatDate = (date) => {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(date));
  };

  return (
    <div className="overflow-x-auto">
      <table>
        <thead>
          <tr>
            <th>Order</th>
            <th>Date</th>
            <th>Items</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => {
            const { id, createdAt, items, total, status } = order;

            return (
              <tr key={id}>
                <td>#{id.slice(0, 8)}</td>
                <td>{formatDate(createdAt)}</td>
                <td>{items.length}</td>
                <td>{formatPrice(total)}</td>
                <td>{status}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default OrdersTable;

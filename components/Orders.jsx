import React, { useState, useEffect } from "react";

const Orders = () => {
  const [orders, setOrders] = useState(
    JSON.parse(localStorage.getItem("orders")) || []
  );

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const updateStatus = (id) => {
    setOrders(
      orders.map((o) => {
        if (o.id === id) {
          let newStatus = o.status === "Pending" ? "Delivered" : o.status === "Delivered" ? "Cancelled" : "Pending";
          return { ...o, status: newStatus };
        }
        return o;
      })
    );
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold mb-4">Orders Management</h2>
      {orders.length === 0 ? (
        <p className="text-gray-400">No orders yet.</p>
      ) : (
        <div className="overflow-auto max-h-[500px] bg-[#111827] rounded-xl p-4">
          <table className="w-full text-left text-white">
            <thead className="bg-gray-800">
              <tr>
                <th className="p-2">User</th>
                <th className="p-2">Product</th>
                <th className="p-2">Category</th>
                <th className="p-2">Qty</th>
                <th className="p-2">Status</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-gray-700 hover:bg-gray-700">
                  <td className="p-2">{o.user}</td>
                  <td className="p-2">{o.product}</td>
                  <td className="p-2">{o.category}</td>
                  <td className="p-2">{o.qty}</td>
                  <td className="p-2">{o.status}</td>
                  <td className="p-2">
                    <button
                      onClick={() => updateStatus(o.id)}
                      className="bg-blue-600 px-3 py-1 rounded-md hover:opacity-80"
                    >
                      Update Status
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Orders;

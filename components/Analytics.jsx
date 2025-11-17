import React, { useEffect, useState } from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const Analytics = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setProducts(JSON.parse(localStorage.getItem("products")) || []);
    setOrders(JSON.parse(localStorage.getItem("orders")) || []);
    setUsers(JSON.parse(localStorage.getItem("users")) || []);
  }, []);

  // Product counts per category
  const categoryCounts = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  // Order counts per status
  const statusCounts = orders.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1;
    return acc;
  }, {});

  // Optional: User counts by type/status (if you have status stored)
  const userCounts = users.reduce((acc, u) => {
    const status = u.status || "Registered"; // default to "Registered"
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {});

  const productData = {
    labels: Object.keys(categoryCounts),
    datasets: [
      {
        label: "Products per Category",
        data: Object.values(categoryCounts),
        backgroundColor: ["#3B82F6", "#F97316", "#10B981", "#F43F5E", "#8B5CF6"],
      },
    ],
  };

  const orderData = {
    labels: Object.keys(statusCounts),
    datasets: [
      {
        label: "Orders per Status",
        data: Object.values(statusCounts),
        backgroundColor: ["#FBBF24", "#3B82F6", "#EF4444"],
      },
    ],
  };

  const userData = {
    labels: Object.keys(userCounts),
    datasets: [
      {
        label: "Users Registered",
        data: Object.values(userCounts),
        backgroundColor: ["#3B82F6", "#F43F5E", "#10B981"],
      },
    ],
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-semibold">Analytics Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#111827] p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-4">Products by Category</h3>
          <Bar data={productData} />
        </div>

        <div className="bg-[#111827] p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-4">Orders by Status</h3>
          <Pie data={orderData} />
        </div>

        <div className="bg-[#111827] p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-4">Users Registered</h3>
          <Bar data={userData} />
        </div>
      </div>
    </div>
  );
};

export default Analytics;

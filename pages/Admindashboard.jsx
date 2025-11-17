import React, { useState, useContext } from "react";
import { Authcontext } from "../Contextapi/Authcontext";
import Analytics from "../components/Analytics";
import Users from "../components/Users";
import Products from "../components/Products";
import Orders from "../components/Orders";

const AdminDashboard = () => {
  const { user, logoutUser } = useContext(Authcontext);
  const [activeTab, setActiveTab] = useState("analytics");

  if (!user || user.role !== "admin")
    return <p className="text-white p-6">Access Denied</p>;

  const tabs = [
    { key: "analytics", label: "Analytics" },
    { key: "users", label: "Users" },
    { key: "products", label: "Products" },
    { key: "orders", label: "Orders" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center p-4 bg-[#030712] shadow-md">
        <h1 className="text-2xl font-bold tracking-widest">SHREX Admin</h1>
        <button
          onClick={logoutUser}
          className="bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-2 rounded-md hover:opacity-80"
        >
          Logout
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-60 bg-[#111827] p-4 flex flex-col space-y-4">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`p-2 rounded-md text-left hover:bg-gray-700 ${
                activeTab === tab.key ? "bg-gray-700" : ""
              }`}
            >
              {tab.label}
            </button>
          ))}
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-auto">
          {activeTab === "analytics" && <Analytics />}
          {activeTab === "users" && <Users />}
          {activeTab === "products" && <Products />}
          {activeTab === "orders" && <Orders />}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;

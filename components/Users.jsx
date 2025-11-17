import React, { useState, useContext, useEffect } from "react";
import { Authcontext } from "../Contextapi/Authcontext";

const Users = () => {
  const { users, setusers } = useContext(Authcontext);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name: "", email: "", role: "user" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddOrEdit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return alert("Please fill all fields");

    if (editingId) {
      setusers(users.map((u) => (u.id === editingId ? { ...u, ...form } : u)));
      setEditingId(null);
    } else {
      setusers([...users, { id: Date.now(), ...form }]);
    }

    setForm({ name: "", email: "", role: "user" });
  };

  const handleEdit = (user) => {
    setForm({ name: user.name, email: user.email, role: user.role });
    setEditingId(user.id);
  };

  const handleDelete = (id) => {
    setusers(users.filter((u) => u.id !== id));
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 text-white">
      <h2 className="text-2xl font-semibold tracking-wide">
        Users Management
      </h2>

      {/* Add / Edit Form in Card */}
      <div className="bg-[#111827] rounded-2xl p-6 shadow-lg w-full md:w-2/3 lg:w-1/2">
        <h3 className="text-lg font-semibold mb-4">
          {editingId ? "Edit User" : "Add New User"}
        </h3>
        <form onSubmit={handleAddOrEdit} className="flex flex-col space-y-3">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleInput}
            className="p-3 rounded-md bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleInput}
            className="p-3 rounded-md bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
          <select
            name="role"
            value={form.role}
            onChange={handleInput}
            className="p-3 rounded-md bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button
            type="submit"
            className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-3 rounded-md font-semibold hover:opacity-90 mt-2"
          >
            {editingId ? "Update User" : "Add User"}
          </button>
        </form>
      </div>

      {/* Search Bar */}
      <div>
        <input
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-3 rounded-md w-full bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
        />
      </div>

      {/* User List Table */}
      <div className="overflow-auto max-h-[400px] bg-[#111827] rounded-xl shadow-md">
        <table className="w-full text-left text-white border-collapse">
          <thead className="bg-gray-800">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((u) => (
                <tr
                  key={u.id}
                  className="border-b border-gray-700 hover:bg-gray-700 transition"
                >
                  <td className="p-3">{u.name}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3 ">
                    <span
                      className={`inline-block min-w-[80px] px-3 py-1 rounded-full text-sm font-semibold text-center ${
                        u.role === "admin"
                          ? "bg-red-600 text-white"
                          : "bg-blue-600 text-white"
                      }`}
                    >
                      {u.role || 'user'}
                    </span>
                  </td>
                  <td className="p-3 flex gap-2 justify-center">
                    <button
                      onClick={() => handleEdit(u)}
                      className="bg-yellow-500 px-3 py-1 rounded-md text-black font-semibold hover:bg-yellow-400 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(u.id)}
                      className="bg-red-600 px-3 py-1 rounded-md text-white font-semibold hover:bg-red-500 transition"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="text-center text-gray-400 py-4"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;

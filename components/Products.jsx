import React, { useState, useEffect } from "react";

const Products = () => {
  const [products, setProducts] = useState(
    JSON.parse(localStorage.getItem("products")) || []
  );

  const [form, setForm] = useState({
    title: "",
    image: "",
    desc: "",
    productNumber: "",
    Price: "",
    category: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [filterCategory, setFilterCategory] = useState("all");

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const handleInput = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleAddOrEdit = (e) => {
    e.preventDefault();
    if (
      !form.title ||
      !form.image ||
      !form.desc ||
      !form.productNumber ||
      !form.Price ||
      !form.category
    )
      return alert("Fill all fields");

    const newProduct = {
      ...form,
      Price: Number(form.Price),
    };

    if (editingId) {
      setProducts(products.map((p) => (p.id === editingId ? newProduct : p)));
      setEditingId(null);
    } else {
      setProducts([...products, { id: Date.now(), ...newProduct }]);
    }

    setForm({
      title: "",
      image: "",
      desc: "",
      productNumber: "",
      Price: "",
      category: "",
    });
  };

  const handleEdit = (p) => {
    setForm(p);
    setEditingId(p.id);
  };

  const handleDelete = (id) =>
    setProducts(products.filter((p) => p.id !== id));

  // Filter products list
  const filteredProducts =
    filterCategory === "all"
      ? products
      : products.filter((p) => p.category === filterCategory);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold mb-4">Products Management</h2>

      {/* Product Form (Column Layout) */}
      <form
        onSubmit={handleAddOrEdit}
        className="bg-[#111827] p-6 rounded-xl flex flex-col gap-4"
      >
        <input
          name="title"
          placeholder="Product Title"
          value={form.title}
          onChange={handleInput}
          className="p-2 rounded-md text-white"
        />
        <input
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleInput}
          className="p-2 rounded-md text-white"
        />
        <input
          name="desc"
          placeholder="Description"
          value={form.desc}
          onChange={handleInput}
          className="p-2 rounded-md text-white"
        />
        <input
          name="productNumber"
          placeholder="Product Number"
          value={form.productNumber}
          onChange={handleInput}
          className="p-2 rounded-md text-white"
        />
        <input
          name="Price"
          placeholder="Product Price"
          value={form.Price}
          onChange={handleInput}
          className="p-2 rounded-md text-white"
        />
        <select
          name="category"
          value={form.category}
          onChange={handleInput}
          className="p-2 rounded-md text-blue-400"
        >
          <option value="">Select Category</option>
          <option value="shirts">Shirts</option>
          <option value="tshirts">T-Shirts</option>
          <option value="hoodies">Hoodies</option>
          <option value="shorts">Shorts</option>
          <option value="jeans">Jeans</option>
        </select>

        <button
          type="submit"
          className="bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-2 rounded-md hover:opacity-80"
        >
          {editingId ? "Update Product" : "Add Product"}
        </button>
      </form>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap gap-2 bg-[#111827] p-4 rounded-xl">
        {["All", "Shirts", "TShirts", "Hoodies", "Shorts", "Jeans"].map(
          (cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat.toLowerCase())}
              className={`px-4 py-2 rounded-full font-medium text-white transition-colors ${
                filterCategory === cat.toLowerCase()
                  ? "bg-blue-600"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
            >
              {cat}
            </button>
          )
        )}
      </div>

      {/* Product List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((p) => (
          <div
            key={p.id}
            className="bg-[#111827] p-4 rounded-xl shadow-md flex flex-col"
          >
            <img
              src={p.image}
              alt={p.title}
              className="h-64 w-full object-cover rounded-md mb-4"
            />
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <p className="text-gray-300">{p.desc}</p>
            <p className="text-gray-400 mt-1">Product No: {p.productNumber}</p>

            {/* PRICE DISPLAY FIXED */}
            <p className="text-gray-400 mt-1">
              Price: ₹{p.Price || "N/A"}
            </p>

            <p className="text-gray-400 mt-1">Category: {p.category}</p>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => handleEdit(p)}
                className="bg-yellow-500 px-3 py-1 rounded-md hover:opacity-80"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(p.id)}
                className="bg-red-500 px-3 py-1 rounded-md hover:opacity-80"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;

import React, { useState, useEffect, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Authcontext } from "../Contextapi/Authcontext";
import { toast } from "react-toastify";

const UserProducts = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const filterCategory = query.get("category")?.toLowerCase();

  const navigate = useNavigate();
  const { user, cart, setCart } = useContext(Authcontext);

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const storedProducts = JSON.parse(localStorage.getItem("products")) || [];

    const cleaned = storedProducts.map((p) => ({
      ...p,
      price: Number((p.price ?? p.Price ?? 0).toString().replace(/[^0-9]/g, "")) || 0,
    }));
    setProducts(cleaned);
  }, []);

  const addToCart = (product) => {
    if (!user) {
      toast.error("Please log in to add items!");
      return;
    }

    const normalizedProduct = { ...product, price: Number(product.price || 0) };
    const existing = cart.find((p) => p.id === normalizedProduct.id);

    let updatedCart = existing
      ? cart.map((p) =>
          p.id === normalizedProduct.id ? { ...p, quantity: p.quantity + 1 } : p
        )
      : [...cart, { ...normalizedProduct, quantity: 1 }];

    setCart(updatedCart);
    localStorage.setItem(`cart_${user.email}`, JSON.stringify(updatedCart));
    toast.success("Added to cart!");
  };

  const buyNow = (product) => {
    if (!user) {
      toast.error("Please log in to continue!");
      return;
    }

    const updatedCart = [
      { ...product, price: Number(product.price || 0), quantity: 1 },
    ];

    setCart(updatedCart);
    localStorage.setItem(`cart_${user.email}`, JSON.stringify(updatedCart));
    navigate("/checkout");
  };

  const displayedProducts = filterCategory
    ? products.filter((p) => p.category?.toLowerCase() === filterCategory)
    : products;

  return (
    <div className="min-h-screen mx-auto bg-[#0a0e17] p-4">
      <h2 className="text-2xl font-bold text-white mb-6 capitalize text-center">
        {filterCategory ? `${filterCategory} Collection` : "All Products"}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-10 justify-items-center">
        {displayedProducts.map((p) => (
          <div
            key={p.id}
            className="bg-[#111827] rounded-2xl shadow-lg p-5 flex flex-col items-center w-[360px] transition-transform hover:scale-[1.01] hover:shadow-xl"
          >
            <div className="w-full h-72 bg-[#0d0f14] rounded-xl overflow-hidden flex justify-center items-center">
              <img
                src={p.image || "/placeholder.jpg"}
                alt={p.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col flex-grow mt-3 w-full">
              <h3 className="text-lg font-semibold text-white">{p.title}</h3>
              <p className="text-gray-300 text-sm mt-1 line-clamp-2">{p.desc}</p>

              <p className="text-gray-200 mt-2 font-bold text-lg">
                ₹{Number(p.price).toLocaleString("en-IN")}
              </p>

              <p className="text-gray-400 text-sm capitalize">
                Category: {p.category}
              </p>

              <div className="mt-auto">
                <button
                  onClick={() => addToCart(p)}
                  className="w-full mt-4 bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-2 rounded-lg text-white font-medium hover:opacity-90"
                >
                  Add to Cart
                </button>

                <button
                  onClick={() => buyNow(p)}
                  className="w-full mt-3 bg-green-600 px-4 py-2 rounded-lg text-white font-medium hover:bg-green-700"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}

        {displayedProducts.length === 0 && (
          <p className="text-white col-span-full text-center mt-10 text-lg">
            No products available in this category.
          </p>
        )}
      </div>
    </div>
  );
};

export default UserProducts;

import React, { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { Authcontext } from "../Contextapi/Authcontext";

const CartPage = () => {
  const navigate = useNavigate();
  const { user } = useContext(Authcontext);

  const email = user?.email;                // ✅ get logged-in user's email
  const cartKey = `cart_${email}`;          // ✅ unique cart per user

  const [cart, setCart] = useState([]);

  // 🟢 Load Cart
  useEffect(() => {
    if (!email) return; // stop until user loads

    const storedCart = JSON.parse(localStorage.getItem(cartKey)) || [];

    const fixedCart = storedCart.map(item => ({
      ...item,
      price: Number(item.price) || 0,        // FIX: price was Price
      quantity: Number(item.quantity) || 1,
    }));

    setCart(fixedCart);
  }, [email]);

  // 🟢 Update quantity
  const updateQuantity = (id, change) => {
    const updatedCart = cart.map(item =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + change) }
        : item
    );

    setCart(updatedCart);
    localStorage.setItem(cartKey, JSON.stringify(updatedCart));
  };

  // 🟢 Remove item
  const removeItem = (id) => {
    const updatedCart = cart.filter(item => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem(cartKey, JSON.stringify(updatedCart));
  };

  // 🟢 Totals
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.05;
  const shipping = subtotal > 0 ? 49 : 0;
  const grandTotal = subtotal + tax + shipping;

  return (
    <section className="min-h-screen bg-[#0a0e17] text-white px-4 py-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* 🛒 Cart Items */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

          {cart.length === 0 ? (
            <p className="text-gray-400">
              Your cart is empty.{" "}
              <Link to="/products" className="text-blue-500 hover:underline">
                Shop Now
              </Link>
            </p>
          ) : (
            <>
              {cart.map(item => (
                <div
                  key={item.id}
                  className="flex gap-4 bg-[#151a25] p-4 rounded-lg mb-4 items-center"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="text-gray-400">₹{item.price}</p>
                    <p className="text-gray-500 text-sm">{item.desc}</p>

                    {/* quantity controls */}
                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="px-3 py-1 bg-gray-700 rounded"
                      >
                        -
                      </button>
                      <span className="min-w-[30px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="px-3 py-1 bg-gray-700 rounded"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* 🗑 remove button */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 hover:text-red-600"
                  >
                    <Trash2 size={22} />
                  </button>
                </div>
              ))}
            </>
          )}
        </div>

        {/* 💳 Summary Card */}
        {cart.length > 0 && (
          <div className="bg-[#151a25] p-6 rounded-xl shadow-md h-fit">
            <h3 className="text-xl font-semibold mb-4">Order Summary</h3>

            <div className="space-y-2 text-gray-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between">
                <span>Tax (5%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>₹{shipping}</span>
              </div>

              <hr className="border-gray-600 my-2" />

              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>₹{grandTotal.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="mt-6 w-full bg-green-600 py-3 rounded-md font-semibold hover:bg-green-700 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default CartPage;

import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Authcontext } from "../Contextapi/Authcontext";
import { toast } from "react-toastify";

const Checkout = () => {
  const navigate = useNavigate();
  const { user, cart, setCart } = useContext(Authcontext);

  const [total, setTotal] = useState(0);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    address: "",
    phone: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("UPI");

  // 🟢 Load cart from localStorage if App reloads
  useEffect(() => {
    if (!user?.email) return;

    const savedCart = JSON.parse(localStorage.getItem(`cart_${user.email}`)) || [];
    setCart(savedCart);
  }, [user, setCart]);

  // 🟢 Calculate total
  useEffect(() => {
    const totalPrice = cart.reduce((sum, item) => {
      const price = Number(String(item.price).replace(/[^\d.-]/g, "")) || 0;
      return sum + price * (item.quantity || 1);
    }, 0);
    setTotal(totalPrice);
  }, [cart]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🟢 Handle Payment
  const handlePayment = (e) => {
    e.preventDefault();

    if (!form.name || !form.address || !form.phone) {
      toast.error("Please fill in all required fields!");
      return;
    }

    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const newOrder = {
      id: Date.now(),
      user: form.name,
      email: form.email,
      address: form.address,
      phone: form.phone,
      paymentMethod,
      items: cart,
      total,
      status: "Pending",
    };

    localStorage.setItem("orders", JSON.stringify([...existingOrders, newOrder]));

    toast.success(`Payment successful via ${paymentMethod}! Order placed 🎉`);

    localStorage.removeItem(`cart_${user.email}`);
    setCart([]);

    navigate("/");
  };

  if (!user) {
    return navigate("/login");
  }

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center mt-20 text-white bg-[#0a0e17] min-h-screen">
        <h2 className="text-2xl font-bold">Your cart is empty 🛒</h2>
        <button
          onClick={() => navigate("/products")}
          className="mt-4 bg-indigo-600 px-4 py-2 rounded-md text-white hover:bg-indigo-700"
        >
          Go Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Billing Section */}
        <form onSubmit={handlePayment} className="bg-[#111827] p-6 rounded-2xl shadow-lg">
          <h3 className="text-xl font-semibold mb-6 text-indigo-400">Billing Details</h3>

          <div className="space-y-4">
            <input name="name" placeholder="Full Name" value={form.name}
              onChange={handleChange} required className="w-full p-2 rounded bg-gray-800 text-white" />

            <input name="email" readOnly value={form.email}
              className="w-full p-2 rounded bg-gray-800 text-gray-400 cursor-not-allowed" />

            <input name="phone" placeholder="Phone"
              onChange={handleChange} required className="w-full p-2 rounded bg-gray-800 text-white" />

            <textarea name="address" placeholder="Address"
              onChange={handleChange} required className="w-full p-2 rounded bg-gray-800 text-white" />

            {/* Payment Options */}
            <div className="space-y-2">
              {["UPI", "Credit Card", "Cash on Delivery"].map((method) => (
                <label key={method} className="flex gap-2 items-center">
                  <input type="radio" name="payment"
                    checked={paymentMethod === method}
                    onChange={() => setPaymentMethod(method)}
                    className="accent-indigo-500" />
                  {method}
                </label>
              ))}
            </div>

            <button type="submit"
              className="w-full mt-6 bg-green-600 py-3 rounded-md font-semibold hover:bg-green-700">
              Pay ₹{total.toLocaleString("en-IN")}
            </button>
          </div>
        </form>

        {/* Summary Section */}
        <div className="bg-[#111827] p-6 rounded-2xl shadow-lg">
          <h3 className="text-xl font-semibold mb-4 text-indigo-400">Order Summary</h3>
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between border-b border-gray-700 py-2">
              <span>{item.title} x {item.quantity}</span>
              <span>₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
            </div>
          ))}
          <h4 className="mt-4 text-lg font-bold">
            Total: ₹{total.toLocaleString("en-IN")}
          </h4>
        </div>

      </div>
    </div>
  );
};

export default Checkout;

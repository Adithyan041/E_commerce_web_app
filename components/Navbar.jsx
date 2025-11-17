import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { Authcontext } from "../Contextapi/Authcontext";
import { FiMenu, FiX, FiShoppingCart } from "react-icons/fi";

const Navbar = () => {
  const { user, logoutUser } = useContext(Authcontext);
  const [isOpen, setIsOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const isAdmin = user?.role === "admin";

  const toggleMenu = () => setIsOpen(!isOpen);

  // Track cart for normal users
  useEffect(() => {
    const updateCartCount = () => {
      if (!isAdmin) {
        const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
        const totalItems = storedCart.reduce(
          (sum, item) => sum + (item.quantity || 1),
          0
        );
        setCartCount(totalItems);
      }
    };
    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    return () => window.removeEventListener("storage", updateCartCount);
  }, [isAdmin]);

  const CategoryLinks = () => (
    <>
      <Link to="/products?category=shirts" onClick={() => setIsOpen(false)}>Shirts</Link>
      <Link to="/products?category=tshirts" onClick={() => setIsOpen(false)}>T-Shirts</Link>
      <Link to="/products?category=hoodies" onClick={() => setIsOpen(false)}>Hoodies</Link>
      <Link to="/products?category=shorts" onClick={() => setIsOpen(false)}>Shorts</Link>
      <Link to="/products?category=jeans" onClick={() => setIsOpen(false)}>Jeans</Link>
    </>
  );

  return (
    <nav className="bg-[#030712] text-white">
      <div className="w-full px-4 sm:px-6 lg:px-15">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link
            to="/"
            className="font-bold text-xl tracking-widest"
            style={{ fontFamily: "Orbitron" }}
          >
            SHREX
          </Link>

          {/* Desktop menu for normal users */}
          {!isAdmin && (
            <div className="hidden md:flex gap-7">
              <CategoryLinks />
            </div>
          )}

          {/* Desktop Auth + Cart */}
          <div className="hidden md:flex items-center space-x-6">
            {!isAdmin && <Link to="/">Home</Link>}

            {!isAdmin && (
              <Link to="/cart" className="relative">
                <FiShoppingCart size={22} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}

            {!user && !isAdmin && (
              <>
                <Link to="/Login">Login</Link>
                <Link to="/Signup">Signup</Link>
              </>
            )}

            {user && (
              <button onClick={logoutUser} className="hover:underline">
                Logout
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          {!isAdmin && (
            <button onClick={toggleMenu} className="md:hidden">
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile dropdown */}
      {!isAdmin && isOpen && (
        <div className="md:hidden bg-[#111827] px-3 pt-3 pb-4 space-y-2">
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <div className="flex flex-col space-y-1">
            <CategoryLinks />
          </div>
          <Link
            to="/cart"
            className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-700"
            onClick={() => setIsOpen(false)}
          >
            <FiShoppingCart />
            <span>Cart ({cartCount})</span>
          </Link>
          {!user && (
            <>
              <Link to="/Login" onClick={() => setIsOpen(false)}>Login</Link>
              <Link to="/Signup" onClick={() => setIsOpen(false)}>Signup</Link>
            </>
          )}
        </div>
      )}

      {/* Admin view: only logo + logout */}
      {isAdmin && (
        <div className="hidden md:flex justify-end p-4">
          <button onClick={logoutUser} className="hover:underline bg-red-600 px-4 py-2 rounded-md">
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

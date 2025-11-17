import { useState, createContext, useEffect } from "react";
import { toast } from "react-toastify";

export const Authcontext = createContext();

export const Authprovider = ({ children }) => {
  const [users, setusers] = useState(JSON.parse(localStorage.getItem("users")) || []);
  const [user, setuser] = useState(null);

  const [cart,setCart]= useState([]);

  const adminCredentials = {
    name: "admin",
    email: "admin@gmail.com",
    password: "admin123",
    role: "admin",
  };

  // ✅ Load user from localStorage on mount
useEffect(() => {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  
  if (storedUser) {
    setuser(storedUser);
    
    const userCart = JSON.parse(
      localStorage.getItem(`cart_${storedUser.email}`)
    ) || [];
    
    setCart(userCart);
  }
}, []);

  const registerUsers = (formdata) => {
    const newuser = { id: Date.now(), ...formdata };
    const updatedusers = [...users, newuser];
    setusers(updatedusers);
    localStorage.setItem("users", JSON.stringify(updatedusers));
    toast.success("Registration successful!");
  };

  const loginUsers = (formdata) => {
    const existingUser = users.find(
      (u) => u.email === formdata.email && u.password === formdata.password
    );
    if (!existingUser) {
      toast.error("Invalid email or password!");
      return false;
    }
    setuser(existingUser);
    localStorage.setItem("user", JSON.stringify(existingUser));
    toast.success(`Welcome back, ${existingUser.name}!`);
    return true;
  };

  const admin = (formdata) => {
    if (
      formdata.email === adminCredentials.email &&
      formdata.password === adminCredentials.password
    ) {
      setuser(adminCredentials);
      localStorage.setItem("user", JSON.stringify(adminCredentials));
      toast.success("Welcome Admin!");
      return { success: true, role: "admin" };
    }
    return { success: false };
  };

const logoutUser = () => {
  if (user?.email) {
    localStorage.removeItem(`cart_${user.email}`);
  }
  setuser(null);
  setCart([]);
  localStorage.removeItem("user");
  toast.info("Logged out successfully!");
};

  return (
    <Authcontext.Provider
      value={{
        user,
        users,
        cart,
        setCart,
        setusers,
        setuser,
        registerUsers,
        loginUsers,
        logoutUser,
        admin,
      }}
    >
      {children}
    </Authcontext.Provider>
  );
};

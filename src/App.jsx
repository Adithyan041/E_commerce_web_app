import React from 'react'
import Navbar from '../components/Navbar'
import { Routes,Route, useLocation } from 'react-router-dom'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Signup from '../pages/Signup'
import { Authprovider } from '../Contextapi/Authcontext'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ProtectedAdminRoute from '../components/ProtectedAdminRoute'
import Admindashboard from '../pages/Admindashboard'
import UserProducts from '../components/UserProducts'
import CartPage from '../pages/CartPage'
import Checkout from '../pages/Checkout'
const AppContent = () => {
    const location = useLocation();
     const hideNavbar = location.pathname.startsWith("/admin");
  return (
    <div>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Login' element={<Login/>}/>
        <Route path='/Signup' element={<Signup/>}/>
        <Route path="/products" element={<UserProducts />} />
        <Route path="/cart" element={<CartPage />} />
          <Route path='/checkout' element={<Checkout />} />
          <Route
             path="/admin"
             element={
        <ProtectedAdminRoute>
           <Admindashboard />
         </ProtectedAdminRoute>
    }
  />
      </Routes>
       <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  )
}

const App = () => {
  return (
    <Authprovider>
      <AppContent />
    </Authprovider>
  );
};

export default App

import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Container from 'react-bootstrap/Container';

import { UserProvider } from './context/UserContext';
import { CartProvider } from './context/CartContext';

import AppNavbar from './components/AppNavbar';

import Home from './pages/Home';
import Products from './pages/Products';
import ProductView from './pages/ProductView';
import AddProduct from './pages/AddProduct';
import Cart from './pages/Cart'; 
import Register from './pages/Register';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Logout from './pages/Logout';
import Error from './pages/Error';
import UserOrders from './pages/UserOrders';

function App() {
  const [user, setUser] = useState({
    id: null,
    isAdmin: null
  });

  const [token, setToken] = useState(localStorage.getItem('token'));

  function unsetUser() {
    localStorage.clear();
    setToken(null);
    setUser({ id: null, isAdmin: null });
  }

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken) {
      setUser({ id: null, isAdmin: null });
      setToken(null);
      return;
    }

    fetch(`${process.env.REACT_APP_API_BASE_URL}/users/details`, {
      headers: {
        Authorization: `Bearer ${storedToken}`
      }
    })
      .then(res => res.json())
      .then(data => {
        if (data && data._id) {
          setUser({
            id: data._id,
            isAdmin: data.isAdmin
          });
          setToken(storedToken);
        } else {
          setUser({ id: null, isAdmin: null });
          setToken(null);
        }
      })
      .catch(() => {
        setUser({ id: null, isAdmin: null });
        setToken(null);
      });
  }, []);

  useEffect(() => {
    setToken(localStorage.getItem('token'));
  }, [user]);

  return (
    <UserProvider value={{ user, setUser, unsetUser }}>
      <CartProvider token={token}>
        <Router>
          <AppNavbar />
          <Container>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:productId" element={<ProductView />} />
              <Route path="/addProduct" element={<AddProduct />} />
              <Route path="/userOrders" element={<UserOrders />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/logout" element={<Logout />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="*" element={<Error />} />
            </Routes>
          </Container>
        </Router>
      </CartProvider>
    </UserProvider>
  );
}

export default App;

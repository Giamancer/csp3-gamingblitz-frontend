import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { UserProvider } from './context/UserContext';
import { CartProvider } from './context/CartContext';

import AppNavbar from './components/AppNavbar';
import Footer from './components/Footer'; // Imported new Footer component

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
import CheckoutSuccess from './pages/CheckoutSuccess';

const ignoreResizeObserverError = (err) => {
  if (
    err.message &&
    err.message.includes('ResizeObserver loop completed') &&
    typeof err.stopImmediatePropagation === 'function'
  ) {
    err.stopImmediatePropagation();
  }
};

window.addEventListener('error', ignoreResizeObserverError);

function App() {
  return (
    <UserProvider>
      <CartProvider>
        <Router>
          <div className="d-flex flex-column min-vh-100">
          <AppNavbar />
          <Container className="flex-grow-1">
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
              <Route path="/checkout-success" element={<CheckoutSuccess />} />
              <Route path="*" element={<Error />} />
            </Routes>
          </Container>
          <Footer /> {/* New Footer component */}
          </div>
        </Router>
      </CartProvider>
    </UserProvider>
  );
}

export default App;

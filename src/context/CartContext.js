import React, { createContext, useState, useEffect, useContext } from 'react';
import UserContext from './UserContext';
import { Notyf } from 'notyf';
import 'notyf/notyf.min.css';

const notyf = new Notyf();
const CartContext = createContext();

export function CartProvider({ children }) {
  const { token } = useContext(UserContext);  // get token internally now

  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState(null);

  const fetchCart = async () => {
    if (!token) {
      setCartItems([]);
      setTotalPrice(0);
      setError(null);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}/cart/get-cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || 'Failed to load cart');
      }
      const data = await res.json();
      setCartItems(data.cartItems || []);
      setTotalPrice(data.totalPrice || 0);
      setError(null);
    } catch (err) {
      setError(err.message || 'Unexpected error');
      setCartItems([]);
      setTotalPrice(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [token]);

  const addToCart = async (productId, price, quantity) => {
    if (!token) {
      notyf.error('Please log in to add items to cart');
      return;
    }
    try {
      setUpdating(true);
      const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}/cart/add-to-cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId, price, quantity }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to add item to cart');
      }
      notyf.success(data.message || 'Item added to cart!');
      await fetchCart();
    } catch (err) {
      notyf.error(err.message || 'Error adding to cart');
    } finally {
      setUpdating(false);
    }
  };

  const updateQuantity = async (productId, newQty) => {
    if (newQty < 1) return;
    if (!token) {
      notyf.error('Please log in to update cart');
      return;
    }
    try {
      setUpdating(true);
      const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}/cart/update-cart-quantity`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId, newQuantity: newQty }),
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || 'Failed to update quantity');
      }
      notyf.success('Quantity updated');
      await fetchCart();
    } catch (err) {
      notyf.error(err.message);
    } finally {
      setUpdating(false);
    }
  };

  const removeFromCart = async (productId) => {
    if (!token) {
      notyf.error('Please log in to remove items');
      return;
    }
    try {
      setUpdating(true);
      const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}/cart/${productId}/remove-from-cart`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to remove item');
      notyf.success('Item removed');
      await fetchCart();
    } catch (err) {
      notyf.error(err.message);
    } finally {
      setUpdating(false);
    }
  };

  const clearCart = async () => {
    if (!token) {
      notyf.error('Please log in to clear the cart');
      return;
    }
    try {
      setUpdating(true);
      const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}/cart/clear-cart`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to clear cart');
      notyf.success('Cart cleared');
      await fetchCart();
    } catch (err) {
      notyf.error(err.message);
    } finally {
      setUpdating(false);
    }
  };

const checkout = async () => {
  if (!token) {
    notyf.error('Please log in to checkout');
    return null;
  }
  if (cartItems.length === 0) {
    notyf.error('Your cart is empty');
    return null;
  }
  try {
    setUpdating(true);
    const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}/order/checkout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();
    if (!res.ok) {
      if (data.error?.includes('Product with ID') && data.error?.includes('not found')) {
        notyf.error('One or more products in your cart are no longer available.');
        return null;
      }
      throw new Error(data.error || data.message || 'Checkout failed');
    }
    notyf.success(data.message || 'Order created successfully!');
    setCartItems([]);
    setTotalPrice(0);
    return data;  // <-- Return checkout success data
  } catch (err) {
    notyf.error(err.message || 'Checkout error');
    return null;
  } finally {
    setUpdating(false);
  }
};

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalPrice,
        loading,
        error,
        updating,
        fetchCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        checkout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartContext;

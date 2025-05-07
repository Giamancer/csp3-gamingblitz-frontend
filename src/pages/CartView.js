import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Table, Button, Form } from 'react-bootstrap';
import UserContext from '../context/UserContext';

const CartView = () => {
    const [cartItems, setCartItems] = useState([]);
    const { user } = useContext(UserContext);
    const navigate = useNavigate();

    useEffect(() => {
        // Fetch cart items from the backend when the component mounts
        fetchCartItems();
    }, [user.id]); // Fetch cart whenever the user ID changes (login/logout)

    const fetchCartItems = async () => {
        const token = localStorage.getItem('token');
        if (token && user.id) {
            try {
                const response = await fetch('${process.env.REACT_APP_API_BASE_URL}/b3/cart', { // Replace with your actual endpoint
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                if (response.ok) {
                    const data = await response.json();
                    setCartItems(data); // Assuming the backend returns an array of cart items
                } else {
                    console.error('Failed to fetch cart items:', response.status);
                    setCartItems([]);
                }
            } catch (error) {
                console.error('Error fetching cart items:', error);
                setCartItems([]);
            }
        } else {
            setCartItems([]); // Clear cart if no token or user ID
        }
    };

    const handleRemoveItem = async (itemId) => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/b3/cart/remove/${itemId}`, { // Replace with your actual endpoint
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                if (response.ok) {
                    fetchCartItems(); // Refresh the cart after removal
                } else {
                    console.error('Failed to remove item:', response.status);
                }
            } catch (error) {
                console.error('Error removing item:', error);
            }
        }
    };

    const handleClearCart = async () => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const response = await fetch('${process.env.REACT_APP_API_BASE_URL}/b3/cart/clear', { // Replace with your actual endpoint
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                if (response.ok) {
                    setCartItems([]); // Clear the local state
                } else {
                    console.error('Failed to clear cart:', response.status);
                }
            } catch (error) {
                console.error('Error clearing cart:', error);
            }
        }
    };

    const handleQuantityChange = async (itemId, newQuantity) => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/b3/cart/update/${itemId}`, { // Replace with your actual endpoint
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ quantity: Math.max(1, parseInt(newQuantity)) }),
                });
                if (response.ok) {
                    fetchCartItems(); // Refresh the cart after quantity change
                } else {
                    console.error('Failed to update quantity:', response.status);
                }
            } catch (error) {
                console.error('Error updating quantity:', error);
            }
        }
    };

    const incrementQuantity = (item) => {
        handleQuantityChange(item.id, item.quantity + 1);
    };

    const decrementQuantity = (item) => {
        if (item.quantity > 1) {
            handleQuantityChange(item.id, item.quantity - 1);
        }
    };

    const calculateSubtotal = (item) => {
        return item.price * item.quantity; // Assuming your item object has 'price'
    };

    const calculateTotalPrice = () => {
        return cartItems.reduce((total, item) => total + calculateSubtotal(item), 0);
    };

    const handleCheckout = async () => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const response = await fetch('${process.env.REACT_APP_API_BASE_URL}/b3/checkout', { // Replace with your actual checkout endpoint
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ items: cartItems }), // Send the cart items to the backend
                });
                if (response.ok) {
                    setCartItems([]); // Clear local cart on successful checkout
                    navigate('/'); // Redirect to homepage or order history
                    alert('Checkout successful!');
                    // Optionally, you might get an order ID or confirmation from the backend
                } else {
                    console.error('Checkout failed:', response.status);
                    alert('Checkout failed. Please try again.');
                }
            } catch (error) {
                console.error('Error during checkout:', error);
                alert('Error during checkout.');
            }
        }
    };

    if (!user.id) {
        return <div className="container mt-5"><h2>Please log in to view your cart.</h2><p><Link to="/login">Log In</Link></p></div>;
    }

    if (cartItems.length === 0) {
        return <div className="container mt-5"><h2>Your Cart is Empty</h2><p><Link to="/products">Browse Products</Link></p></div>;
    }

    return (
        <div className="container mt-5">
            <h2>Your Shopping Cart</h2>
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {cartItems.map(item => (
                        <tr key={item.id}>
                            <td>{item.name}</td> {/* Assuming your item has a 'name' */}
                            <td>₱{item.price && item.price.toFixed(2)}</td> {/* Assuming your item has a 'price' */}
                            <td>
                                <div className="d-flex align-items-center">
                                    <Button variant="outline-secondary" size="sm" onClick={() => decrementQuantity(item)}>-</Button>
                                    <Form.Control
                                        type="number"
                                        min="1"
                                        value={item.quantity}
                                        onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                                        className="form-control mx-2"
                                        style={{ width: '60px' }}
                                    />
                                    <Button variant="outline-secondary" size="sm" onClick={() => incrementQuantity(item)}>+</Button>
                                </div>
                            </td>
                            <td>₱{item.price && (item.price * item.quantity).toFixed(2)}</td>
                            <td>
                                <Button variant="danger" size="sm" onClick={() => handleRemoveItem(item.id)}>
                                    Remove
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            <div className="d-flex justify-content-end mt-3">
                <h4>Total: ₱{calculateTotalPrice().toFixed(2)}</h4>
            </div>

            <div className="d-flex justify-content-between mt-3">
                <Button variant="outline-secondary" as={Link} to="/products">
                    Continue Shopping
                </Button>
                <Button variant="danger" onClick={handleClearCart}>
                    Clear Cart
                </Button>
                <Button variant="success" onClick={handleCheckout}>
                    Checkout
                </Button>
            </div>
        </div>
    );
};

export default CartView;
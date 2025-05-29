import React, { useContext } from 'react';
import { Container, Table, Button, Spinner, Alert, Form } from 'react-bootstrap';
import CartContext from '../context/CartContext';

export default function CartPage() {
  const {
    cartItems,
    totalPrice,
    loading,
    error,
    updating,
    updateQuantity,
    removeFromCart,
    clearCart,
    checkout,
  } = useContext(CartContext);

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" />
        <p>Loading cart...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  if (cartItems.length === 0) {
    return (
      <Container className="py-5 text-center">
        <Alert variant="info">Your cart is empty.</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h2 className="mb-4">Your Cart</h2>
      <Table bordered hover>
        <thead>
          <tr>
            <th>Product Name</th>
            <th style={{ width: '120px' }}>Quantity</th>
            <th>Price</th>
            <th>Subtotal</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item) => {
            const product = item.productId || {};
            const id = product._id || item._id;
            const name = product.name || 'Unknown Product';
            const price = product.price ?? 0;
            const quantity = item.quantity ?? 1;
            const subtotal = price * quantity;

            return (
              <tr key={id}>
                <td>{name}</td>
                <td>
                  <Form.Control
                    type="number"
                    min="1"
                    value={quantity}
                    disabled={updating}
                    onChange={(e) => updateQuantity(product._id, parseInt(e.target.value, 10))}
                  />
                </td>
                <td>₱{price.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}</td>
                <td>₱{subtotal.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}</td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    disabled={updating}
                    onClick={() => removeFromCart(product._id)}
                  >
                    Remove
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>

      <div className="d-flex justify-content-between align-items-center mt-4">
        <h4>
          Total: ₱{totalPrice.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}
        </h4>
        <div>
          <Button variant="success" className="me-2" onClick={checkout} disabled={updating}>
            Checkout
          </Button>
          <Button variant="outline-danger" onClick={clearCart} disabled={updating}>
            Clear Cart
          </Button>
        </div>
      </div>
    </Container>
  );
}

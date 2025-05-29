import React from 'react';
import { Container, Alert, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function CheckoutSuccessPage() {
  const navigate = useNavigate();

  return (
    <Container className="py-5 text-center">
      <Alert variant="success" className="mb-4">
        <h3>Thank you for your purchase!</h3>
        <p>Your order has been placed successfully.</p>
      </Alert>
      <Button variant="primary" onClick={() => navigate('/')}>
        Continue Shopping
      </Button>
    </Container>
  );
}

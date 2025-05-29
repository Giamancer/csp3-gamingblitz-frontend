import React from 'react';
// Import additional Bootstrap components for enhanced layout and styling
import { Container, Alert, Button, Card, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function CheckoutSuccessPage() {
    const navigate = useNavigate(); // Navigation logic - PRESERVED

    return (
        <Container className="my-5 d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
            <Row className="w-100 justify-content-center">
                <Col xs={12} md={8} lg={6}>
                    <Card className="text-center shadow-lg p-4 bg-success text-white"> {/* Applied Card, shadow, padding, background, text color */}
                        <Card.Body>
                            <h3 className="display-4 fw-bold mb-3">🎉 Order Confirmed! 🎉</h3> {/* Enhanced heading */}
                            <p className="lead mb-4">
                                Thank you for your purchase! Your order has been placed successfully.
                                You will receive an email confirmation shortly.
                            </p>
                            {/* The original Alert content is now integrated directly into the Card.Body */}
                            {/* <Alert variant="success" className="mb-4">
                                <h3>Thank you for your purchase!</h3>
                                <p>Your order has been placed successfully.</p>
                            </Alert> */}

                            <Button
                                variant="light" // Changed to 'light' for contrast on success background
                                size="lg" // Larger button
                                className="mt-3 shadow" // Added margin-top and shadow
                                onClick={() => navigate('/')} // Navigation logic - PRESERVED
                            >
                                Continue Shopping
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

// import React from 'react';
// import { Container, Alert, Button } from 'react-bootstrap';
// import { useNavigate } from 'react-router-dom';

// export default function CheckoutSuccessPage() {
//   const navigate = useNavigate();

//   return (
//     <Container className="py-5 text-center">
//       <Alert variant="success" className="mb-4">
//         <h3>Thank you for your purchase!</h3>
//         <p>Your order has been placed successfully.</p>
//       </Alert>
//       <Button variant="primary" onClick={() => navigate('/')}>
//         Continue Shopping
//       </Button>
//     </Container>
//   );
// }

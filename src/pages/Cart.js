import React, { useContext, useState } from 'react';
// Import additional Bootstrap components for enhanced layout
import { Container, Table, Button, Spinner, Alert, Form, Row, Col, Card } from 'react-bootstrap';
import CartContext from '../context/CartContext';
import { useNavigate } from 'react-router-dom'; 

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
        checkout: contextCheckout,
    } = useContext(CartContext);

    const navigate = useNavigate(); 
    const [checkoutSuccess, setCheckoutSuccess] = useState(false);

    // Wrap the context checkout to handle success state - PRESERVED EXACTLY
    const checkout = async () => {
        try {
            await contextCheckout();
            // If no errors thrown, assume success and show success page
            setCheckoutSuccess(true);
        } catch (err) {
            // Errors are already handled inside contextCheckout via notifications
            // So no extra handling here, but added 'err' to catch for completeness.
        }
    };

    // Loading State Display - MODERNIZED
    if (loading) {
        return (
            <Container className="my-5 py-5 d-flex flex-column justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
                <Spinner animation="border" variant="primary" className="mb-3" style={{ width: '3rem', height: '3rem' }} />
                <p className="lead text-muted">Loading your cart...</p>
            </Container>
        );
    }

    // Error State Display - MODERNIZED
    if (error) {
        return (
            <Container className="my-5 py-5">
                <Alert variant="danger" className="text-center shadow-sm">
                    <Alert.Heading>Oh Snap! Something went wrong.</Alert.Heading>
                    <p>{error}</p>
                    <hr />
                    <p className="mb-0">Please try refreshing the page or contact support.</p>
                </Alert>
            </Container>
        );
    }

    // Checkout Success State Display - MODERNIZED
    if (checkoutSuccess) {
        return (
            <Container className="my-5 py-5 text-center">
                <Card className="shadow-lg p-4 mb-4 bg-success text-white">
                    <Card.Body>
                        <h3 className="display-5 fw-bold mb-3">Thank you for your purchase!</h3>
                        <p className="lead">Your order has been placed successfully.</p>
                    </Card.Body>
                </Card>
                <Button
                    variant="light"
                    size="lg"
                    className="shadow"
                    onClick={() => setCheckoutSuccess(false)}
                >
                    Continue Shopping
                </Button>
            </Container>
        );
    }

    // Empty Cart State Display - MODERNIZED
    if (cartItems.length === 0) {
        return (
            <Container className="my-5 py-5 text-center">
                <Alert variant="info" className="shadow-sm">
                    <Alert.Heading>Your cart is empty!</Alert.Heading>
                    <p className="lead">Looks like you haven't added anything to your cart yet.</p>
                    <hr />
                    <Button
                        variant="outline-primary"
                        onClick={() => navigate('/products')}
                    >
                        Start Shopping Now
                    </Button>
                </Alert>
            </Container>
        );
    }

    // Main Cart Content Display - MODERNIZED
    return (
        <Container className="my-5">
            <h1 className="text-center mb-5 display-4 fw-bold text-primary">Your Shopping Cart</h1>

            <Card className="shadow-lg p-4">
                <Card.Body>
                    <Table responsive hover className="mb-4 align-middle">
                        <thead className="table-light">
                            <tr className="text-center">
                                <th>Product Name</th>
                                <th style={{ width: '150px' }}>Quantity</th>
                                <th>Price</th>
                                <th>Subtotal</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cartItems.map((item) => {
                                const product = typeof item.productId === 'object' ? item.productId : {};
                                const id = product._id || item.productId || item._id || item.id;
                                const name = product.name || 'Unknown Product';
                                const price = product.price ?? 0;
                                const quantity = item.quantity ?? 1;
                                const subtotal = price * quantity;

                                return (
                                    <tr key={id} className="text-center">
                                        <td>{name}</td>
                                        <td>
                                            <div className="d-flex justify-content-center align-items-center">
                                                <Button
                                                    variant="outline-secondary"
                                                    size="sm"
                                                    onClick={() => updateQuantity(id, quantity - 1)}
                                                    disabled={quantity <= 1 || updating}
                                                >
                                                    -
                                                </Button>
                                                <span className="mx-2 fw-bold fs-5">{quantity}</span>
                                                <Button
                                                    variant="outline-secondary"
                                                    size="sm"
                                                    onClick={() => updateQuantity(id, quantity + 1)}
                                                    disabled={updating}
                                                >
                                                    +
                                                </Button>
                                            </div>
                                        </td>
                                        <td>₱{price.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}</td>
                                        <td className="fw-bold">₱{subtotal.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}</td>
                                        <td>
                                            <Button
                                                variant="danger"
                                                size="sm"
                                                disabled={updating}
                                                onClick={() => removeFromCart(id)}
                                            >
                                                Remove
                                            </Button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </Table>

                    <Row className="justify-content-end align-items-center mt-4">
                        <Col xs={12} md={4} className="text-end mb-3">
                            <h3 className="fw-bold text-success">
                                Total: ₱{totalPrice.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}
                            </h3>
                        </Col>
                        <Col xs={12} md={5} className="d-flex justify-content-end gap-2 mb-3">
                            <Button
                                variant="primary"
                                size="lg"
                                className="shadow"
                                onClick={checkout}
                                disabled={updating || cartItems.length === 0}
                            >
                                Checkout
                            </Button>
                            <Button
                                variant="outline-secondary"
                                size="lg"
                                onClick={clearCart}
                                disabled={updating || cartItems.length === 0}
                            >
                                Clear Cart
                            </Button>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>
        </Container>
    );
}

// import React, { useContext, useState } from 'react';
// import { Container, Table, Button, Spinner, Alert, Form } from 'react-bootstrap';
// import CartContext from '../context/CartContext';

// export default function CartPage() {
//   const {
//     cartItems,
//     totalPrice,
//     loading,
//     error,
//     updating,
//     updateQuantity,
//     removeFromCart,
//     clearCart,
//     checkout: contextCheckout,
//   } = useContext(CartContext);

//   const [checkoutSuccess, setCheckoutSuccess] = useState(false);

//   // Wrap the context checkout to handle success state
//   const checkout = async () => {
//     try {
//       await contextCheckout();
//       // If no errors thrown, assume success and show success page
//       setCheckoutSuccess(true);
//     } catch {
//       // Errors are already handled inside contextCheckout via notifications
//       // So no extra handling here
//     }
//   };

//   if (loading) {
//     return (
//       <Container className="py-5 text-center">
//         <Spinner animation="border" />
//         <p>Loading cart...</p>
//       </Container>
//     );
//   }

//   if (error) {
//     return (
//       <Container className="py-5">
//         <Alert variant="danger">{error}</Alert>
//       </Container>
//     );
//   }

//   if (checkoutSuccess) {
//     return (
//       <Container className="py-5 text-center">
//         <Alert variant="success" className="mb-4">
//           <h3>Thank you for your purchase!</h3>
//           <p>Your order has been placed successfully.</p>
//         </Alert>
//         <Button
//           variant="primary"
//           onClick={() => setCheckoutSuccess(false)}
//         >
//           Continue Shopping
//         </Button>
//       </Container>
//     );
//   }

//   if (cartItems.length === 0) {
//     return (
//       <Container className="py-5 text-center">
//         <Alert variant="info">Your cart is empty.</Alert>
//       </Container>
//     );
//   }

//   return (
//     <Container className="py-5">
//       <h2 className="mb-4">Your Cart</h2>
//       <Table bordered hover>
//         <thead>
//           <tr>
//             <th>Product Name</th>
//             <th style={{ width: '120px' }}>Quantity</th>
//             <th>Price</th>
//             <th>Subtotal</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {cartItems.map((item) => {
//             const product = typeof item.productId === 'object' ? item.productId : {};
//             const id = product._id || item.productId || item._id || item.id;
//             const name = product.name || 'Unknown Product';
//             const price = product.price ?? 0;
//             const quantity = item.quantity ?? 1;
//             const subtotal = price * quantity;

//             return (
//               <tr key={id}>
//                 <td>{name}</td>
//                 <td>
//                   <Form.Control
//                     type="number"
//                     min="1"
//                     value={quantity}
//                     disabled={updating}
//                     onChange={(e) => {
//                       const val = parseInt(e.target.value, 10);
//                       if (val > 0) updateQuantity(id, val);
//                     }}
//                   />
//                 </td>
//                 <td>₱{price.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}</td>
//                 <td>₱{subtotal.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}</td>
//                 <td>
//                   <Button
//                     variant="danger"
//                     size="sm"
//                     disabled={updating}
//                     onClick={() => removeFromCart(id)}
//                   >
//                     Remove
//                   </Button>
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </Table>

//       <div className="d-flex justify-content-between align-items-center mt-4">
//         <h4>
//           Total: ₱{totalPrice.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}
//         </h4>
//         <div>
//           <Button variant="success" className="me-2" onClick={checkout} disabled={updating}>
//             Checkout
//           </Button>
//           <Button variant="outline-danger" onClick={clearCart} disabled={updating}>
//             Clear Cart
//           </Button>
//         </div>
//       </div>
//     </Container>
//   );
// }

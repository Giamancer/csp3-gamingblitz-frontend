import { useState, useEffect } from 'react';
// Import additional Bootstrap components for enhanced layout and modern design
import { Container, Row, Col, Table, Button, Card, Spinner, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function UserOrders() {
    const [orders, setOrders] = useState([]); // Orders state - PRESERVED
    const [loading, setLoading] = useState(true); // Added loading state for better UX
    const [error, setError] = useState(null); // Added error state for better UX
    const navigate = useNavigate(); // Navigation hook - PRESERVED

    useEffect(() => {
        setLoading(true); // Set loading true at start of fetch
        setError(null); // Clear previous errors

        fetch(`${process.env.REACT_APP_API_BASE_URL}/order/all-orders`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })
            .then(res => {
                if (!res.ok) {
                    // Check for non-2xx responses
                    throw new Error(`HTTP error! Status: ${res.status}`);
                }
                return res.json();
            })
            .then(data => {
                if (data.orders) {
                    setOrders(data.orders);
                } else {
                    // Handle cases where the API might return an error message but not throw HTTP error
                    setError(data.message || 'Error fetching orders. No orders found.');
                    console.error('Error fetching orders:', data.message);
                    setOrders([]); // Ensure orders array is empty
                }
                setLoading(false); // Set loading false on success
            })
            .catch(err => {
                console.error('Error:', err);
                setError('Failed to load orders. Please try again later.'); // User-friendly error message
                setLoading(false); // Set loading false on error
                setOrders([]); // Ensure orders array is empty
            });
    }, []); // Dependency array - PRESERVED

    // --- Loading State Display ---
    if (loading) {
        return (
            <Container className="my-5 py-5 text-center d-flex flex-column justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
                <Spinner animation="border" variant="primary" className="mb-3" style={{ width: '3rem', height: '3rem' }} />
                <p className="lead text-muted">Loading your order history...</p>
            </Container>
        );
    }

    // --- Error State Display ---
    if (error) {
        return (
            <Container className="my-5 py-5 text-center">
                <Alert variant="danger" className="shadow-sm">
                    <Alert.Heading>Error Loading Orders</Alert.Heading>
                    <p>{error}</p>
                    <hr />
                    <Button variant="primary" onClick={() => navigate('/products')}>
                        Continue Shopping
                    </Button>
                </Alert>
            </Container>
        );
    }

    // --- No Orders Found State Display ---
    if (orders.length === 0 && !loading && !error) { // Ensure it's not loading or in error state
        return (
            <Container className="my-5 py-5 text-center">
                <Card className="shadow-lg p-4 mb-4 bg-info text-white">
                    <Card.Body>
                        <h3 className="display-5 fw-bold mb-3">No Orders Yet!</h3>
                        <p className="lead">It looks like you haven't placed any orders with us.</p>
                    </Card.Body>
                </Card>
                <Button variant="primary" size="lg" className="shadow" onClick={() => navigate('/products')}>
                    Start Shopping Now
                </Button>
            </Container>
        );
    }

    // --- Main Orders Display ---
    return (
        <Container className="my-5">
            <h1 className="text-center mb-5 display-4 fw-bold text-primary">Your Order History</h1>

            <Row className="justify-content-center">
                <Col xs={12}>
                    <Card className="shadow-lg p-4"> {/* Card wrapper for the table */}
                        <Card.Body className="p-0"> {/* Remove default padding if table takes full space */}
                            <Table striped bordered hover responsive className="mb-0 align-middle"> {/* Remove bottom margin if inside Card.Body without padding */}
                                <thead className="table-dark text-center"> {/* Darker header for contrast */}
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Date Purchased</th>
                                        <th>Product(s)</th>
                                        <th>Total Price</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map(order => (
                                        <tr key={order._id} className="text-center">
                                            <td>{order._id}</td>
                                            {/* Format date for better readability */}
                                            <td>{new Date(order.purchasedOn).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</td>
                                            <td>
                                                {order.productsOrdered.map((product, index) => (
                                                    <div key={index} className="py-1">
                                                        <strong className="text-info">{product.productId?.name || 'Unknown Product'}</strong> (Qty: {product.quantity})
                                                    </div>
                                                ))}
                                            </td>
                                            <td className="fw-bold text-success">
                                                ₱{order.totalPrice.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}
                                            </td>
                                            <td>
                                                <span className={`badge ${order.status === 'completed' ? 'bg-success' : order.status === 'pending' ? 'bg-warning text-dark' : 'bg-secondary'}`}>
                                                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row className="mt-5 justify-content-center">
                <Col xs="auto">
                    <Button variant="outline-primary" size="lg" className="shadow" onClick={() => navigate('/products')}>
                        Continue Shopping
                    </Button>
                </Col>
            </Row>
        </Container>
    );
}


// import { useState, useEffect } from 'react';
// import { Row, Col, Table, Button } from 'react-bootstrap';
// import { useNavigate } from 'react-router-dom';

// export default function UserOrders() {
//     const [orders, setOrders] = useState([]);
//     const navigate = useNavigate();

//     useEffect(() => {
//         fetch(`${process.env.REACT_APP_API_BASE_URL}/order/all-orders`, {
//             method: 'GET',
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Authorization': `Bearer ${localStorage.getItem('token')}`
//             }
//         })
//             .then(res => res.json())
//             .then(data => {
//                 if (data.orders) {
//                     setOrders(data.orders);
//                 } else {
//                     console.error('Error fetching orders:', data.message);
//                 }
//             })
//             .catch(err => {
//                 console.error('Error:', err);
//             });
//     }, []);

//     return (
//         <>
//             <h1 className="text-center my-4">User Orders</h1>
//             <Row className="mb-4 justify-content-center">
//                 <Col xs="auto">
//                     <Button variant="secondary" onClick={() => navigate('/products')}>
//                         Back to Dashboard
//                     </Button>
//                 </Col>
//             </Row>

//             <Table striped bordered hover responsive className="mt-4">
//                 <thead className="text-center">
//                     <tr>
//                         <th>Email</th>
//                         <th>Order ID</th>
//                         <th>User ID</th>
//                         <th>Product(s)</th>
//                         <th>Total Price</th>
//                         <th>Status</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {orders.map(order => (
//                         <tr key={order._id}>
//                             <td>{order.userId?.email || 'N/A'}</td>
//                             <td>{order._id}</td>
//                             <td>{order.userId?._id || 'N/A'}</td>
//                             <td>
//                                 {order.productsOrdered.map((product, index) => (
//                                     <div key={index}>
//                                         {product.productId?.name || 'Unknown Product'} (Qty: {product.quantity})
//                                     </div>
//                                 ))}
//                             </td>
//                             <td>PHP {order.totalPrice.toLocaleString()}</td>
//                             <td>{order.status}</td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </Table>
//         </>
//     );
// }

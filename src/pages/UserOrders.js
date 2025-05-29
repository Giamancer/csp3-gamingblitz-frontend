import { useState, useEffect } from 'react';
import { Row, Col, Table, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function UserOrders() {
    const [orders, setOrders] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch(`${process.env.REACT_APP_API_BASE_URL}/order/all-orders`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })
            .then(res => res.json())
            .then(data => {
                if (data.orders) {
                    setOrders(data.orders);
                } else {
                    console.error('Error fetching orders:', data.message);
                }
            })
            .catch(err => {
                console.error('Error:', err);
            });
    }, []);

    return (
        <>
            <h1 className="text-center my-4">User Orders</h1>
            <Row className="mb-4 justify-content-center">
                <Col xs="auto">
                    <Button variant="secondary" onClick={() => navigate('/products')}>
                        Back to Dashboard
                    </Button>
                </Col>
            </Row>

            <Table striped bordered hover responsive className="mt-4">
                <thead className="text-center">
                    <tr>
                        <th>Email</th>
                        <th>Order ID</th>
                        <th>User ID</th>
                        <th>Product(s)</th>
                        <th>Total Price</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(order => (
                        <tr key={order._id}>
                            <td>{order.userId?.email || 'N/A'}</td>
                            <td>{order._id}</td>
                            <td>{order.userId?._id || 'N/A'}</td>
                            <td>
                                {order.productsOrdered.map((product, index) => (
                                    <div key={index}>
                                        {product.productId?.name || 'Unknown Product'} (Qty: {product.quantity})
                                    </div>
                                ))}
                            </td>
                            <td>PHP {order.totalPrice.toLocaleString()}</td>
                            <td>{order.status}</td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </>
    );
}

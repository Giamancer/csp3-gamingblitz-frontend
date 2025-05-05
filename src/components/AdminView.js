import { useState, useEffect } from 'react';
import { Button, Table, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import ArchiveProduct from './ArchiveProduct';
import UpdateProduct from './UpdateProduct';

export default function AdminView({ productsData, fetchData }) {
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null); // 👈 to manage selected product for update
    const [showUpdateModal, setShowUpdateModal] = useState(false); // 👈 to toggle modal
    const navigate = useNavigate();

    const openUpdateModal = (product) => {
        setSelectedProduct(product);
        setShowUpdateModal(true);
    };

    const closeUpdateModal = () => {
        setSelectedProduct(null);
        setShowUpdateModal(false);
    };

    useEffect(() => {
        const productsArr = productsData.map(product => (
            <tr key={product._id}>
                <td>{product.name}</td>
                <td>{product.description}</td>
                <td>PHP {product.price}</td>
                <td className={product.isActive ? 'text-success' : 'text-danger'}>
                    {product.isActive ? 'Available' : 'Unavailable'}
                </td>
                <td className="d-flex flex-column gap-2">
                    <Button
                        variant="primary"
                        size="sm"
                        onClick={() => openUpdateModal(product)}
                    >
                        Update
                    </Button>

                    <ArchiveProduct
                        product={product}
                        isActive={product.isActive}
                        fetchData={fetchData}
                    />
                </td>
            </tr>
        ));

        setProducts(productsArr);
    }, [productsData, fetchData]);

    return (
        <>
            <h1 className="text-center my-4">Admin Dashboard</h1>

            <Row className="mb-4 justify-content-center">
                <Col xs="auto">
                    <Button variant="primary" onClick={() => navigate('/addProduct')}>
                        Add Product
                    </Button>
                </Col>
                <Col xs="auto">
                    <Button variant="success" onClick={() => navigate('/userOrders')}>
                        Show User Orders
                    </Button>
                </Col>
            </Row>

            <Table striped bordered hover responsive>
                <thead className="text-center">
                    <tr>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Availability</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>{products}</tbody>
            </Table>

            {/* Only render UpdateProduct if selectedProduct is set */}
            {selectedProduct && (
                <UpdateProduct
                    product={selectedProduct}
                    show={showUpdateModal}
                    handleClose={closeUpdateModal}
                    fetchData={fetchData}
                />
            )}
        </>
    );
}

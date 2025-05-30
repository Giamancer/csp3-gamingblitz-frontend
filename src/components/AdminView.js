import { useState, useEffect } from 'react';
import { Button, Table, Row, Col, Container, Card, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import ArchiveProduct from './ArchiveProduct';
import UpdateProduct from './UpdateProduct';
import ProductCard from './ProductCard'; // New import for rendering product image+info in table
import productImageMap from './ProductImageMap'; // Your local product images map

export default function AdminView({ productsData, fetchData }) {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const navigate = useNavigate();

  const openUpdateModal = (product) => {
    setSelectedProduct(product);
    setShowUpdateModal(true);
  };

  const closeUpdateModal = () => {
    setSelectedProduct(null);
    setShowUpdateModal(false);
    fetchData();
  };

  useEffect(() => {
    if (!productsData || productsData.length === 0) {
      setProducts([]);
      return;
    }

    const productsArr = productsData.map((product) => {
      // Use image from map or placeholder
      const imgSrc = product.imageUrl || productImageMap[product.name] || 'https://placehold.co/80x80';

      return (
        <tr key={product._id} className="align-middle text-center">
          {/* Image and Name in one cell for nicer layout */}
          <td className="text-start d-flex align-items-center gap-3">
            <img
              src={imgSrc}
              alt={product.name}
              style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8 }}
            />
            <span>{product.name}</span>
          </td>

          <td className="text-start">
            {product.description.length > 50
              ? product.description.substring(0, 50) + '...'
              : product.description}
          </td>

          <td className="fw-bold text-success">
            ₱{product.price.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}
          </td>

          <td>
            <span className={`badge ${product.isActive ? 'bg-success' : 'bg-danger'}`}>
              {product.isActive ? 'Available' : 'Unavailable'}
            </span>
          </td>

          <td>
            <div className="d-grid gap-2">
              <Button
                variant="warning"
                size="sm"
                className="text-white"
                onClick={() => openUpdateModal(product)}
              >
                Update
              </Button>
              <ArchiveProduct product={product} isActive={product.isActive} fetchData={fetchData} />
            </div>
          </td>
        </tr>
      );
    });

    setProducts(productsArr);
  }, [productsData, fetchData]);

  return (
    <Container fluid className="my-5">
      <h1 className="text-center mb-5 display-4 fw-bold text-primary">Admin Dashboard</h1>

      <Row className="mb-4 justify-content-center">
        <Col xs={12} md={8} lg={6}>
          <Card className="shadow-sm p-3 border-0">
            <Card.Body className="d-flex flex-wrap justify-content-center gap-3">
              <Button variant="primary" size="lg" className="shadow-sm" onClick={() => navigate('/addProduct')}>
                <i className="bi bi-plus-circle me-2"></i> Add Product
              </Button>
              <Button variant="info" size="lg" className="shadow-sm text-white" onClick={() => navigate('/userOrders')}>
                <i className="bi bi-receipt me-2"></i> View User Orders
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="justify-content-center">
        <Col xs={12}>
          <Card className="shadow-lg p-4 border-0">
            <Card.Body className="p-0">
              {products.length > 0 ? (
                <Table striped bordered hover responsive className="mb-0 align-middle text-center">
                  <thead className="table-dark">
                    <tr>
                      <th>Product</th> {/* Image + Name */}
                      <th>Description</th>
                      <th>Price</th>
                      <th>Availability</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>{products}</tbody>
                </Table>
              ) : (
                <Alert variant="info" className="text-center m-4">
                  <Alert.Heading>No Products Found</Alert.Heading>
                  <p>There are no products to display in the system. Start by adding a new product!</p>
                  <hr />
                  <Button variant="primary" onClick={() => navigate('/addProduct')}>
                    Add First Product
                  </Button>
                </Alert>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {selectedProduct && (
        <UpdateProduct
          product={selectedProduct}
          show={showUpdateModal}
          handleClose={closeUpdateModal}
          fetchData={fetchData}
        />
      )}
    </Container>
  );
}

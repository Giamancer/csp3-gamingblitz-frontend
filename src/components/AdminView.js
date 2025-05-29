import { useState, useEffect } from 'react';
// Import additional Bootstrap components for enhanced layout and modern design
import { Button, Table, Row, Col, Container, Card, Spinner, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import ArchiveProduct from './ArchiveProduct'; // PRESERVED
import UpdateProduct from './UpdateProduct'; // PRESERVED

export default function AdminView({ productsData, fetchData }) {
    // State for mapped products for display - PRESERVED
    const [products, setProducts] = useState([]);
    // State to manage selected product for update modal - PRESERVED
    const [selectedProduct, setSelectedProduct] = useState(null);
    // State to toggle update modal visibility - PRESERVED
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const navigate = useNavigate(); // Navigation hook - PRESERVED

    // Function to open the update modal - PRESERVED
    const openUpdateModal = (product) => {
        setSelectedProduct(product);
        setShowUpdateModal(true);
    };

    // Function to close the update modal - PRESERVED
    const closeUpdateModal = () => {
        setSelectedProduct(null);
        setShowUpdateModal(false);
        fetchData(); // Re-fetch data after modal close (important for update reflection)
    };

    // useEffect to process productsData into table rows - PRESERVED
    useEffect(() => {
        if (!productsData || productsData.length === 0) {
            setProducts([]); // Ensure empty array if no data or data is empty
            return;
        }

        const productsArr = productsData.map(product => (
            <tr key={product._id} className="align-middle text-center"> {/* Align middle for better vertical alignment */}
                <td>{product.name}</td>
                {/* Truncate description for better table readability */}
                <td className="text-start">{product.description.length > 50 ? product.description.substring(0, 50) + '...' : product.description}</td>
                <td className="fw-bold text-success">
                    ₱{product.price.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')} {/* Format price */}
                </td>
                <td>
                    <span className={`badge ${product.isActive ? 'bg-success' : 'bg-danger'}`}>
                        {product.isActive ? 'Available' : 'Unavailable'}
                    </span>
                </td>
                <td>
                    <div className="d-grid gap-2"> {/* Use d-grid for cleaner button stacking */}
                        <Button
                            variant="warning" // Warning for update for visual distinction
                            size="sm"
                            className="text-white" // Ensure text is visible on warning background
                            onClick={() => openUpdateModal(product)}
                        >
                            Update
                        </Button>
                        <ArchiveProduct
                            product={product} // PRESERVED
                            isActive={product.isActive} // PRESERVED
                            fetchData={fetchData} // PRESERVED
                        />
                    </div>
                </td>
            </tr>
        ));

        setProducts(productsArr);
    }, [productsData, fetchData, openUpdateModal]); // Added openUpdateModal to dependency array for completeness

    return (
        <Container fluid className="my-5"> {/* Use fluid for wider container */}
            <h1 className="text-center mb-5 display-4 fw-bold text-primary">Admin Dashboard</h1>

            {/* Admin Actions Section */}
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
                            {/* You might add more admin actions here */}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Products Table Section */}
            <Row className="justify-content-center">
                <Col xs={12}>
                    <Card className="shadow-lg p-4 border-0"> {/* Card wrapper for the table */}
                        <Card.Body className="p-0">
                            {products.length > 0 ? (
                                <Table striped bordered hover responsive className="mb-0 align-middle">
                                    <thead className="table-dark text-center">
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

            {/* Update Product Modal */}
            {selectedProduct && (
                <UpdateProduct
                    product={selectedProduct} // PRESERVED
                    show={showUpdateModal} // PRESERVED
                    handleClose={closeUpdateModal} // PRESERVED
                    fetchData={fetchData} // PRESERVED
                />
            )}
        </Container>
    );
}


// import { useState, useEffect } from 'react';
// import { Button, Table, Row, Col } from 'react-bootstrap';
// import { useNavigate } from 'react-router-dom';
// import ArchiveProduct from './ArchiveProduct';
// import UpdateProduct from './UpdateProduct';

// export default function AdminView({ productsData, fetchData }) {
//     const [products, setProducts] = useState([]);
//     const [selectedProduct, setSelectedProduct] = useState(null); // 👈 to manage selected product for update
//     const [showUpdateModal, setShowUpdateModal] = useState(false); // 👈 to toggle modal
//     const navigate = useNavigate();

//     const openUpdateModal = (product) => {
//         setSelectedProduct(product);
//         setShowUpdateModal(true);
//     };

//     const closeUpdateModal = () => {
//         setSelectedProduct(null);
//         setShowUpdateModal(false);
//     };

//     useEffect(() => {
//         const productsArr = productsData.map(product => (
//             <tr key={product._id}>
//                 <td>{product.name}</td>
//                 <td>{product.description}</td>
//                 <td>PHP {product.price}</td>
//                 <td className={product.isActive ? 'text-success' : 'text-danger'}>
//                     {product.isActive ? 'Available' : 'Unavailable'}
//                 </td>
//                 <td className="d-flex flex-column gap-2">
//                     <Button
//                         variant="primary"
//                         size="sm"
//                         onClick={() => openUpdateModal(product)}
//                     >
//                         Update
//                     </Button>

//                     <ArchiveProduct
//                         product={product}
//                         isActive={product.isActive}
//                         fetchData={fetchData}
//                     />
//                 </td>
//             </tr>
//         ));

//         setProducts(productsArr);
//     }, [productsData, fetchData]);

//     return (
//         <>
//             <h1 className="text-center my-4">Admin Dashboard</h1>

//             <Row className="mb-4 justify-content-center">
//                 <Col xs="auto">
//                     <Button variant="primary" onClick={() => navigate('/addProduct')}>
//                         Add Product
//                     </Button>
//                 </Col>
//                 <Col xs="auto">
//                     <Button variant="success" onClick={() => navigate('/userOrders')}>
//                         Show User Orders
//                     </Button>
//                 </Col>
//             </Row>

//             <Table striped bordered hover responsive>
//                 <thead className="text-center">
//                     <tr>
//                         <th>Name</th>
//                         <th>Description</th>
//                         <th>Price</th>
//                         <th>Availability</th>
//                         <th>Actions</th>
//                     </tr>
//                 </thead>
//                 <tbody>{products}</tbody>
//             </Table>

//             {/* Only render UpdateProduct if selectedProduct is set */}
//             {selectedProduct && (
//                 <UpdateProduct
//                     product={selectedProduct}
//                     show={showUpdateModal}
//                     handleClose={closeUpdateModal}
//                     fetchData={fetchData}
//                 />
//             )}
//         </>
//     );
// }

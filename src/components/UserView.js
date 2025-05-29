import { useState, useEffect } from 'react';
// Import additional Bootstrap components for a better layout and feedback
import { Row, Col, Container, Spinner, Alert, Card } from 'react-bootstrap';
import ProductCard from './ProductCard'; // Importing the ProductCard component - PRESERVED

export default function UserView() {
    const [products, setProducts] = useState([]); // Products state - PRESERVED
    const [loading, setLoading] = useState(true); // Track loading state - PRESERVED
    const [error, setError] = useState(null); // Added state for error handling

    useEffect(() => {
        const fetchData = () => {
            setLoading(true); // Set loading true at the start of fetch
            setError(null); // Clear any previous errors

            fetch(`${process.env.REACT_APP_API_BASE_URL}/products/active`) // Public route for active products - PRESERVED
                .then(res => {
                    if (!res.ok) {
                        // If response is not ok (e.g., 404, 500), throw an error
                        throw new Error(`HTTP error! Status: ${res.status}`);
                    }
                    return res.json();
                })
                .then(data => {
                    console.log("Fetched active products:", data); // Debug log - PRESERVED
                    if (Array.isArray(data)) { // Ensure data is an array
                        setProducts(data); // Set active products - PRESERVED
                    } else {
                        throw new Error("Invalid data format received from API.");
                    }
                    setLoading(false); // Done loading - PRESERVED
                })
                .catch(err => {
                    console.error("Error fetching products:", err);
                    setError("Failed to load products. Please try again later."); // User-friendly error message
                    setLoading(false); // Done loading even in error case - PRESERVED
                });
        };

        fetchData(); // Call fetchData on component mount - PRESERVED
    }, []); // Empty dependency array ensures this runs once - PRESERVED

    return (
        <Container className="my-5 py-5">
            <h1 className="text-center mb-5 display-4 fw-bold text-primary">Our Products</h1>

            {/* --- Loading State Display --- */}
            {loading && (
                <div className="text-center my-5 py-5 d-flex flex-column justify-content-center align-items-center" style={{ minHeight: '40vh' }}>
                    <Spinner animation="border" variant="primary" className="mb-3" style={{ width: '3rem', height: '3rem' }} />
                    <p className="lead text-muted">Loading products...</p>
                </div>
            )}

            {/* --- Error State Display --- */}
            {!loading && error && (
                <div className="text-center my-5 py-5">
                    <Alert variant="danger" className="shadow-sm">
                        <Alert.Heading>Error Loading Products</Alert.Heading>
                        <p>{error}</p>
                        <hr />
                        <p className="mb-0">Please check your internet connection or try refreshing the page.</p>
                    </Alert>
                </div>
            )}

            {/* --- No Products Found State Display --- */}
            {!loading && !error && products.length === 0 && (
                <div className="text-center my-5 py-5">
                    <Card className="shadow-lg p-4 mb-4 bg-info text-white">
                        <Card.Body>
                            <h3 className="display-5 fw-bold mb-3">No Active Products!</h3>
                            <p className="lead">It looks like there are no products available for purchase at the moment. Please check back later!</p>
                        </Card.Body>
                    </Card>
                </div>
            )}

            {/* --- Products Grid Display --- */}
            {!loading && !error && products.length > 0 && (
                <Row className="g-4 justify-content-center"> {/* Use g-4 for consistent gutter spacing and justify-content-center for centering */}
                    {products.map(product => (
                        <Col key={product._id} xs={12} sm={6} md={6} lg={4} xl={3}> {/* Responsive columns for varied screen sizes */}
                            <ProductCard productProp={product} /> {/* ProductCard component - PRESERVED */}
                        </Col>
                    ))}
                </Row>
            )}
        </Container>
    );
}


// import { useState, useEffect } from 'react';
// import { Row, Col } from 'react-bootstrap';
// import ProductCard from './ProductCard';  // Importing the ProductCard component

// export default function UserView() {
//     const [products, setProducts] = useState([]);
//     const [loading, setLoading] = useState(true); // Track loading state

//     useEffect(() => {
//         const fetchData = () => {
//             fetch(`${process.env.REACT_APP_API_BASE_URL}/products/active`)  // Public route for active products
//                 .then(res => res.json())
//                 .then(data => {
//                     console.log("Fetched active products:", data); // Debug log
//                     setProducts(data); // Set active products
//                     setLoading(false); // Done loading
//                 })
//                 .catch(err => {
//                     console.error("Error fetching products:", err);
//                     setLoading(false); // Done loading even in error case
//                 });
//         };

//         fetchData();
//     }, []); // Empty dependency array ensures this runs once on component mount

//     return (
//         <>
//             <h1 className="text-center my-4">Our Products</h1>

//             {loading ? (
//                 <p className="text-center">Loading products...</p>
//             ) : (
//                 <Row className="g-4">
//                     {products.length > 0 ? (
//                         products.map(product => (
//                             <Col xs={12} md={6} lg={4} key={product._id}>
//                                 <ProductCard productProp={product} />
//                             </Col>
//                         ))
//                     ) : (
//                         <p className="text-center">No active products available.</p>
//                     )}
//                 </Row>
//             )}
//         </>
//     );
// }

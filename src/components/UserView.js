import { useState, useEffect } from 'react';
import { Row, Col } from 'react-bootstrap';
import ProductCard from './ProductCard';  // Importing the ProductCard component

export default function UserView() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true); // Track loading state

    useEffect(() => {
        const fetchData = () => {
            fetch(`${process.env.REACT_APP_API_BASE_URL}/products/active`)  // Public route for active products
                .then(res => res.json())
                .then(data => {
                    console.log("Fetched active products:", data); // Debug log
                    setProducts(data); // Set active products
                    setLoading(false); // Done loading
                })
                .catch(err => {
                    console.error("Error fetching products:", err);
                    setLoading(false); // Done loading even in error case
                });
        };

        fetchData();
    }, []); // Empty dependency array ensures this runs once on component mount

    return (
        <>
            <h1 className="text-center my-4">Our Products</h1>

            {loading ? (
                <p className="text-center">Loading products...</p>
            ) : (
                <Row className="g-4">
                    {products.length > 0 ? (
                        products.map(product => (
                            <Col xs={12} md={6} lg={4} key={product._id}>
                                <ProductCard productProp={product} />
                            </Col>
                        ))
                    ) : (
                        <p className="text-center">No active products available.</p>
                    )}
                </Row>
            )}
        </>
    );
}

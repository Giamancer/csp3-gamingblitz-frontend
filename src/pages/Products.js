import { useState, useEffect, useContext } from 'react';
// ProductCard is used inside AdminView/UserView, so no direct visual impact here.
// AdminView and UserView will contain the actual product listing visuals.
import AdminView from '../components/AdminView';
import UserView from '../components/UserView';
import UserContext from '../context/UserContext';
import { Container, Row, Col, Spinner, Alert } from 'react-bootstrap'; // Added for general page layout

export default function Products() {
    const { user } = useContext(UserContext); // User context - PRESERVED
    const [products, setProducts] = useState([]); // Products state - PRESERVED
    const [loading, setLoading] = useState(true); // Added loading state for better UX
    const [fetchError, setFetchError] = useState(null); // Added error state for better UX

    const fetchData = () => {
        setLoading(true); // Set loading true at start of fetch - NEW
        setFetchError(null); // Clear previous errors - NEW

        const fetchUrl = user.isAdmin
            ? `${process.env.REACT_APP_API_BASE_URL}/products/all`
            : `${process.env.REACT_APP_API_BASE_URL}/products/active`;

        fetch(fetchUrl, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })
            .then(res => {
                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }
                return res.json();
            })
            .then(data => {
                console.log("Fetched products:", data);
                // Ensure data is an array before setting
                if (Array.isArray(data)) {
                    setProducts(data);
                } else if (data && typeof data === 'object' && data.products && Array.isArray(data.products)) {
                    // Handle cases where API might return { products: [...] }
                    setProducts(data.products);
                } else {
                    // Fallback if data is not an array as expected
                    console.warn("API returned unexpected data format:", data);
                    setProducts([]);
                }
                setLoading(false); // Set loading false on success - NEW
            })
            .catch(err => {
                console.error("Error fetching products:", err);
                setFetchError("Failed to load products. Please try again later."); // Set error message - NEW
                setLoading(false); // Set loading false on error - NEW
                setProducts([]); // Clear products on error
            });
    };

    useEffect(() => {
        fetchData(); // Fetch data - PRESERVED
    }, [user]); // Dependency array - PRESERVED

    // Modernized loading and error states for the overall page
    if (loading) {
        return (
            <Container className="my-5 py-5 text-center d-flex flex-column justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
                <Spinner animation="border" variant="primary" className="mb-3" />
                <p className="lead text-muted">Loading products...</p>
            </Container>
        );
    }

    if (fetchError) {
        return (
            <Container className="my-5 py-5 text-center">
                <Alert variant="danger" className="shadow-sm">
                    <Alert.Heading>Error loading products</Alert.Heading>
                    <p>{fetchError}</p>
                    <hr />
                    <p className="mb-0">Please check your internet connection or try again.</p>
                </Alert>
            </Container>
        );
    }

    return (
        <Container className="my-5"> {/* Main container for the products page */}
            <h1 className="text-center mx-auto display-5 fw-normal text-primary">
                {user.isAdmin ? "All Products (Admin View)" : "Available Products"}
            </h1>
            <Row className="justify-content-center"> {/* A row for the content */}
                <Col xs={12}>
                    {user.isAdmin
                        ? <AdminView productsData={products} fetchData={fetchData} /> // Render AdminView - PRESERVED
                        : <UserView productsData={products} /> // Render UserView - PRESERVED
                    }
                </Col>
            </Row>
        </Container>
    );
}


// import { useState, useEffect, useContext } from 'react';
// import ProductCard from '../components/ProductCard';
// import AdminView from '../components/AdminView';
// import UserView from '../components/UserView';
// import UserContext from '../context/UserContext';

// export default function Products() {
//     const { user } = useContext(UserContext);
//     const [products, setProducts] = useState([]);

//     const fetchData = () => {
//         const fetchUrl = user.isAdmin
//             ? `${process.env.REACT_APP_API_BASE_URL}/products/all`
//             : `${process.env.REACT_APP_API_BASE_URL}/products/active`;  // Ensure this endpoint is correct for active products

//         fetch(fetchUrl, {
//             headers: {
//                 Authorization: `Bearer ${localStorage.getItem('token')}`
//             }
//         })
//             .then(res => res.json())
//             .then(data => {
//                 console.log("Fetched products:", data); // Debug log to check the fetched data
//                 setProducts(data);
//             })
//             .catch(err => console.error("Error fetching products:", err));
//     };

//     useEffect(() => {
//         fetchData();
//     }, [user]);

//     return user.isAdmin
//         ? <AdminView productsData={products} fetchData={fetchData} />
//         : <UserView productsData={products} />;
// }

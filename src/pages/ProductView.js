import { useState, useEffect, useContext } from 'react';
// Import additional Bootstrap components for a modern layout
import { Container, Button, Card, Row, Col, Spinner, Alert } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { Notyf } from 'notyf'; // Notyf instance - PRESERVED
import CartContext from '../context/CartContext'; // Adjust path as needed - PRESERVED

export default function ProductView() {
    const notyf = new Notyf(); // Notyf instance - PRESERVED
    const navigate = useNavigate(); // Navigation hook - PRESERVED
    const { productId } = useParams(); // Product ID from URL params - PRESERVED

    const { addToCart } = useContext(CartContext); // Add to cart function from context - PRESERVED

    const [product, setProduct] = useState(null); // Product state - PRESERVED
    const [quantity, setQuantity] = useState(1); // Quantity state - PRESERVED
    const [loading, setLoading] = useState(true); // Added loading state for better UX
    const [error, setError] = useState(null); // Added error state for better UX

    const handleQuantityChange = (operation) => {
        // Quantity change logic - PRESERVED
        if (operation === 'increase') {
            setQuantity((prev) => prev + 1);
        } else if (operation === 'decrease' && quantity > 1) {
            setQuantity((prev) => prev - 1);
        }
    };

    const handleAddToCart = () => {
        // Add to cart logic - PRESERVED
        if (!product) return;

        addToCart(product._id || product.productId, product.price, quantity);
        notyf.success('Added to cart successfully!');
        navigate('/cart');
    };

    useEffect(() => {
        setLoading(true); // Set loading to true at start of fetch
        setError(null); // Clear any previous errors

        fetch(`${process.env.REACT_APP_API_BASE_URL}/products/${productId}`)
            .then(async (res) => {
                const contentType = res.headers.get('content-type');
                if (!res.ok) {
                    // If response is not ok, try to read error message or throw generic
                    const errorText = contentType && contentType.includes('application/json') ? await res.json() : await res.text();
                    throw new Error(errorText.message || `HTTP error! status: ${res.status}`);
                }
                if (!contentType || !contentType.includes('application/json')) {
                    const text = await res.text();
                    console.error('HTML received instead of JSON:', text);
                    throw new Error('Invalid JSON response');
                }
                return res.json();
            })
            .then((data) => {
                // Ensure data.data is an object before setting product
                if (data && data.data && typeof data.data === 'object') {
                    setProduct(data.data);
                } else {
                    throw new Error('Product data not found in response');
                }
                setLoading(false); // Set loading to false on success
            })
            .catch((err) => {
                console.error('Error fetching product:', err.message);
                setError("Failed to load product details. It might not exist or there was a network error."); // Set user-friendly error
                notyf.error('Error fetching product.'); // Notyf notification for error - PRESERVED
                setLoading(false); // Set loading to false on error
                setProduct(null); // Clear product on error
            });
    }, [productId]); // Dependency array - PRESERVED

    // Loading State Display
    if (loading) {
        return (
            <Container className="my-5 py-5 text-center d-flex flex-column justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
                <Spinner animation="border" variant="primary" className="mb-3" style={{ width: '3rem', height: '3rem' }} />
                <p className="lead text-muted">Loading product details...</p>
            </Container>
        );
    }

    // Error State Display
    if (error) {
        return (
            <Container className="my-5 py-5 text-center">
                <Alert variant="danger" className="shadow-sm">
                    <Alert.Heading>Product Not Found</Alert.Heading>
                    <p>{error}</p>
                    <hr />
                    <Button variant="primary" onClick={() => navigate('/products')}>
                        Browse All Products
                    </Button>
                </Alert>
            </Container>
        );
    }

    // If product is null (e.g., after an error, or initial state if not caught by loading/error)
    if (!product) {
        return (
            <Container className="my-5 py-5 text-center">
                <Alert variant="info" className="shadow-sm">
                    <Alert.Heading>Product Unavailable</Alert.Heading>
                    <p>The product you are looking for could not be displayed.</p>
                    <hr />
                    <Button variant="primary" onClick={() => navigate('/products')}>
                        Browse All Products
                    </Button>
                </Alert>
            </Container>
        );
    }

    // Main Product Display - MODERNIZED
    return (
        <Container className="my-5">
            <Row className="justify-content-center">
                <Col md={10} lg={8}> {/* Adjust column size for better presentation */}
                    <Card className="shadow-lg p-4 product-view-card"> {/* Added shadow and padding to card */}
                        <Card.Body>
                            <h1 className="text-center mb-4 display-5 fw-bold text-primary">{product.name}</h1>
                            <hr className="mb-4" />

                            <Row className="align-items-center mb-4">
                                {/* Placeholder for product image - you might add img here later */}
                                <Col md={5} className="text-center mb-3 mb-md-0">
                                    <div className="product-image-placeholder border rounded p-4 d-flex justify-content-center align-items-center" style={{ height: '250px', backgroundColor: '#f8f9fa' }}>
                                        <p className="text-muted mb-0">Product Image Placeholder</p>
                                        {/* You can replace this div with an actual <img> tag when you have images */}
                                        {/* <img src={product.imageUrl} alt={product.name} className="img-fluid rounded shadow-sm" /> */}
                                    </div>
                                </Col>

                                <Col md={7}>
                                    <h4 className="text-muted mb-3">Product Description:</h4>
                                    <p className="lead mb-4">{product.description}</p> {/* Lead text for description */}

                                    <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
                                        <h3 className="fw-bold text-success mb-2 mb-md-0">Price: ₱{product.price.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}</h3> {/* Price styling */}

                                        <div className="d-flex align-items-center">
                                            <Button
                                                variant="outline-secondary"
                                                onClick={() => handleQuantityChange('decrease')}
                                                disabled={quantity <= 1} // Disable if quantity is 1
                                                className="rounded-circle d-flex align-items-center justify-content-center"
                                                style={{ width: '38px', height: '38px' }}
                                            >
                                                -
                                            </Button>
                                            <span className="mx-3 fw-bold fs-4">{quantity}</span> {/* Quantity display */}
                                            <Button
                                                variant="outline-secondary"
                                                onClick={() => handleQuantityChange('increase')}
                                                className="rounded-circle d-flex align-items-center justify-content-center"
                                                style={{ width: '38px', height: '38px' }}
                                            >
                                                +
                                            </Button>
                                        </div>
                                    </div>

                                    <Button
                                        variant="primary" // Primary action button
                                        size="lg" // Large button
                                        className="w-100 shadow mt-3" // Full width and shadow
                                        onClick={handleAddToCart}
                                    >
                                        Add to Cart
                                    </Button>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            <div className="text-center mt-5">
                <Button variant="outline-secondary" onClick={() => navigate('/products')}>
                    Back to All Products
                </Button>
            </div>
        </Container>
    );
}


// import { useState, useEffect, useContext } from 'react';
// import { Container, Table, Button } from 'react-bootstrap';
// import { useParams, useNavigate } from 'react-router-dom';
// import { Notyf } from 'notyf';
// import CartContext from '../context/CartContext'; // Adjust path as needed

// export default function ProductView() {
//   const notyf = new Notyf();
//   const navigate = useNavigate();
//   const { productId } = useParams();

//   const { addToCart } = useContext(CartContext);

//   const [product, setProduct] = useState(null);
//   const [quantity, setQuantity] = useState(1);

//   const handleQuantityChange = (operation) => {
//     if (operation === 'increase') {
//       setQuantity((prev) => prev + 1);
//     } else if (operation === 'decrease' && quantity > 1) {
//       setQuantity((prev) => prev - 1);
//     }
//   };

//   const handleAddToCart = () => {
//     if (!product) return;

//     addToCart(product._id || product.productId, product.price, quantity);
//     notyf.success('Added to cart successfully!');
//     navigate('/cart');
//   };

//   useEffect(() => {
//     fetch(`${process.env.REACT_APP_API_BASE_URL}/products/${productId}`)
//       .then(async (res) => {
//         const contentType = res.headers.get('content-type');
//         if (!contentType || !contentType.includes('application/json')) {
//           const text = await res.text();
//           console.error('HTML received instead of JSON:', text);
//           throw new Error('Invalid JSON response');
//         }
//         return res.json();
//       })
//       .then((data) => {
//         setProduct(data.data);
//       })
//       .catch((err) => {
//         console.error('Error fetching product:', err.message);
//         notyf.error('Error fetching product.');
//       });
//   }, [productId]);

//   return (
//     <Container className="mt-5">
//       {product ? (
//         <Table responsive striped bordered>
//           <thead>
//             <tr style={{ backgroundColor: 'black', color: 'white' }}>
//               <th colSpan="2" className="text-center">
//                 <h3>{product.name}</h3>
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr style={{ backgroundColor: 'white' }}>
//               <td colSpan="2">
//                 <p>{product.description}</p>
//                 <h4 style={{ color: 'orange' }}>Price: PHP {product.price}</h4>
//               </td>
//             </tr>
//             <tr style={{ backgroundColor: 'white' }}>
//               <td>
//                 <strong>Quantity</strong>
//               </td>
//               <td>
//                 <Button
//                   variant="outline-secondary"
//                   onClick={() => handleQuantityChange('decrease')}
//                 >
//                   -
//                 </Button>
//                 <span className="mx-3">{quantity}</span>
//                 <Button
//                   variant="outline-secondary"
//                   onClick={() => handleQuantityChange('increase')}
//                 >
//                   +
//                 </Button>
//               </td>
//             </tr>
//             <tr style={{ backgroundColor: '#f0f0f0' }}>
//               <td colSpan="2" className="text-center">
//                 <Button variant="primary" onClick={handleAddToCart}>
//                   Add to Cart
//                 </Button>
//               </td>
//             </tr>
//           </tbody>
//         </Table>
//       ) : (
//         <p>Loading product details...</p>
//       )}
//     </Container>
//   );
// }

import { useState, useEffect } from 'react';
import { Container, Table, Button } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { Notyf } from 'notyf';

export default function ProductView() {
    const notyf = new Notyf();
    const navigate = useNavigate();
    const { productId } = useParams(); // Retrieve the product ID from the URL

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1); // Default quantity is 1

    const handleQuantityChange = (operation) => {
        if (operation === 'increase') {
            setQuantity(prev => prev + 1);
        } else if (operation === 'decrease' && quantity > 1) {
            setQuantity(prev => prev - 1);
        }
    };

    const handleAddToCart = () => {
        // Handle Add To Cart action
        console.log("Product added to cart:", product, "Quantity:", quantity);
        notyf.success("Added to cart successfully!");
        // Redirect to cart or show confirmation
        navigate('/cart');
    };

    useEffect(() => {
        console.log("Fetching product ID:", productId);

        // Fetch product details from the API
        fetch(`${process.env.REACT_APP_API_BASE_URL}/products/${productId}`)
            .then(async (res) => {
                const contentType = res.headers.get("content-type");
                if (!contentType || !contentType.includes("application/json")) {
                    const text = await res.text();
                    console.error("HTML received instead of JSON:", text);
                    throw new Error("Invalid JSON response");
                }
                return res.json();
            })
            .then((data) => {
                console.log("Fetched product data:", data);
                setProduct(data.data); // Assuming `data.data` holds the product info
            })
            .catch((err) => {
                console.error("Error fetching product:", err.message);
                notyf.error("Error fetching product.");
            });
    }, [productId]);

    return (
        <Container className="mt-5">
            {product ? (
                <Table responsive striped bordered>
                    <thead>
                        <tr style={{ backgroundColor: 'black', color: 'white' }}>
                            <th colSpan="2" className="text-center">
                                <h3>{product.name}</h3>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style={{ backgroundColor: 'white' }}>
                            <td colSpan="2">
                                <p>{product.description}</p>
                                <h4 style={{ color: 'orange' }}>Price: PHP {product.price}</h4>
                            </td>
                        </tr>
                        <tr style={{ backgroundColor: 'white' }}>
                            <td>
                                <strong>Quantity</strong>
                            </td>
                            <td>
                                <Button variant="outline-secondary" onClick={() => handleQuantityChange('decrease')}>-</Button>
                                <span className="mx-3">{quantity}</span>
                                <Button variant="outline-secondary" onClick={() => handleQuantityChange('increase')}>+</Button>
                            </td>
                        </tr>
                        <tr style={{ backgroundColor: '#f0f0f0' }}>
                            <td colSpan="2" className="text-center">
                                <Button variant="primary" onClick={handleAddToCart}>
                                    Add to Cart
                                </Button>
                            </td>
                        </tr>
                    </tbody>
                </Table>
            ) : (
                <p>Loading product details...</p>
            )}
        </Container>
    );
}

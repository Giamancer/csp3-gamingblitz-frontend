import { useState, useContext } from 'react';
// Import additional Bootstrap components for enhanced layout and modern form styling
import { Container, Form, Button, Card, Row, Col, Alert } from 'react-bootstrap';
import { Navigate, useNavigate } from 'react-router-dom';
import UserContext from '../context/UserContext'; // PRESERVED
import { Notyf } from 'notyf'; // PRESERVED

export default function AddProduct() {
    const notyf = new Notyf(); // Notyf instance - PRESERVED
    const navigate = useNavigate(); // Navigation hook - PRESERVED
    const { user } = useContext(UserContext); // User context - PRESERVED

    // Input states - PRESERVED
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false); // Added state for submission feedback

    const createProduct = (e) => {
        e.preventDefault(); // Prevent form submission - PRESERVED
        setIsSubmitting(true); // Disable button during submission

        let token = localStorage.getItem('token'); // Token retrieval - PRESERVED
        console.log(token); // Debug log - PRESERVED

        fetch(`${process.env.REACT_APP_API_BASE_URL}/products/`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                name: name,
                description: description,
                price: price
            })
        })
        .then(res => {
            if (!res.ok) {
                // If response is not ok, throw an error to be caught by .catch
                return res.json().then(errorData => {
                    throw new Error(errorData.message || `HTTP error! Status: ${res.status}`);
                });
            }
            return res.json();
        })
        .then(data => {
            console.log(data); // Debug log - PRESERVED
            if (data.success) { // Success check - PRESERVED
                setName("");
                setDescription("");
                setPrice(0);
                notyf.success("Product Added Successfully!"); // Notyf success - PRESERVED
                navigate("/admin"); // Redirect - PRESERVED
            } else {
                notyf.error(data.message || "Error: Something Went Wrong. Please try again."); // Notyf error with API message
            }
            setIsSubmitting(false); // Enable button after submission
        })
        .catch(err => {
            console.error("Error creating product:", err);
            notyf.error(`Error: ${err.message || "Network issue or server is down."}`); // Notyf error with detailed message
            setIsSubmitting(false); // Enable button on error
        });
    }

    // Redirect if not an admin - PRESERVED
    if (user.isAdmin === false || user.isAdmin === null) {
        return <Navigate to="/admin" />;
    }

    return (
        <Container className="my-5 py-5">
            <Row className="justify-content-center">
                <Col md={8} lg={6}>
                    <Card className="shadow-lg p-4"> {/* Modern card container for the form */}
                        <Card.Body>
                            <h1 className="text-center mb-4 display-4 fw-bold text-primary">Add New Product</h1>
                            <hr className="mb-4" />
                            <Form onSubmit={createProduct}>
                                <Form.Group controlId="productName" className="mb-3">
                                    <Form.Label className="fw-bold">Product Name:</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter Product Name"
                                        required
                                        value={name}
                                        onChange={e => setName(e.target.value)}
                                        className="shadow-sm" // Add subtle shadow to inputs
                                    />
                                </Form.Group>

                                <Form.Group controlId="productDescription" className="mb-3">
                                    <Form.Label className="fw-bold">Description:</Form.Label>
                                    <Form.Control
                                        as="textarea" // Use textarea for description
                                        rows={4}
                                        placeholder="Enter Product Description"
                                        required
                                        value={description}
                                        onChange={e => setDescription(e.target.value)}
                                        className="shadow-sm"
                                    />
                                </Form.Group>

                                <Form.Group controlId="productPrice" className="mb-4">
                                    <Form.Label className="fw-bold">Price (PHP):</Form.Label>
                                    <Form.Control
                                        type="number"
                                        placeholder="Enter Price"
                                        required
                                        value={price}
                                        onChange={e => setPrice(parseFloat(e.target.value))} // Parse to float
                                        min="0" // Prevent negative prices
                                        step="0.01" // Allow decimal values
                                        className="shadow-sm"
                                    />
                                </Form.Group>

                                <Button
                                    variant="primary"
                                    type="submit"
                                    className="w-100 py-2 shadow-lg" // Full width, larger, and prominent
                                    disabled={isSubmitting || !name || !description || !price || price <= 0} // Disable if submitting or fields are empty/invalid
                                >
                                    {isSubmitting ? 'Adding Product...' : 'Add Product'}
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            {/* Optional: Add a back button */}
            <Row className="justify-content-center mt-4">
                <Col md={8} lg={6} className="text-center">
                    <Button variant="outline-secondary" onClick={() => navigate('/admin')}>
                        Back to Admin Dashboard
                    </Button>
                </Col>
            </Row>
        </Container>
    );
}


// import { useState, useContext } from 'react';
// import { Form, Button } from 'react-bootstrap';
// import { Navigate, useNavigate } from 'react-router-dom';
// import UserContext from '../context/UserContext';
// import { Notyf } from 'notyf';

// export default function AddProduct() {
//     const notyf = new Notyf();
//     const navigate = useNavigate();
//     const { user } = useContext(UserContext);

//     // input states
//     const [name, setName] = useState("");
//     const [description, setDescription] = useState("");
//     const [price, setPrice] = useState("");

//     const createProduct = (e) => {
//         e.preventDefault(); // Prevent form submission

//         let token = localStorage.getItem('token');
//         console.log(token);

//         fetch(`${process.env.REACT_APP_API_BASE_URL}/products/`, {
//             method: 'POST',
//             headers: {
//                 "Content-Type": "application/json",
//                 'Authorization': `Bearer ${token}`
//             },
//             body: JSON.stringify({
//                 name: name,
//                 description: description,
//                 price: price
//             })
//         })
//         .then(res => res.json())
//         .then(data => {
//             console.log(data);
//             if (data.success) {
//                 setName("");
//                 setDescription("");
//                 setPrice(0);
//                 notyf.success("Product Added");
//                 navigate("/admin"); // Redirect back to the admin dashboard
//             } else {
//                 notyf.error("Error: Something Went Wrong.");
//             }
//         })
//         .catch(err => {
//             notyf.error("Error: Network issue or server is down.");
//         });
//     }

//     return (
//         (user.isAdmin === true) ?
//             <>
//                 <h1 className="my-5 text-center">Add Product</h1>
//                 <Form onSubmit={e => createProduct(e)}>
//                     <Form.Group>
//                         <Form.Label>Name:</Form.Label>
//                         <Form.Control
//                             type="text"
//                             placeholder="Enter Product Name"
//                             required
//                             value={name}
//                             onChange={e => setName(e.target.value)}
//                         />
//                     </Form.Group>
//                     <Form.Group>
//                         <Form.Label>Description:</Form.Label>
//                         <Form.Control
//                             type="text"
//                             placeholder="Enter Description"
//                             required
//                             value={description}
//                             onChange={e => setDescription(e.target.value)}
//                         />
//                     </Form.Group>
//                     <Form.Group>
//                         <Form.Label>Price:</Form.Label>
//                         <Form.Control
//                             type="number"
//                             placeholder="Enter Price"
//                             required
//                             value={price}
//                             onChange={e => setPrice(e.target.value)}
//                         />
//                     </Form.Group>
//                     <Button variant="primary" type="submit" className="my-5">Submit</Button>
//                 </Form>
//             </>
//         : 
//         <Navigate to="/admin" />
//     )
// }

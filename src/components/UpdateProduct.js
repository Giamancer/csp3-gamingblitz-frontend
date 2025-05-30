import { useState, useEffect } from 'react';
// Import additional Bootstrap components for enhanced styling within the modal
import { Modal, Button, Form, Spinner, Alert } from 'react-bootstrap';
import { Notyf } from 'notyf'; // Re-introducing Notyf for direct feedback from modal

export default function UpdateProduct({ product, show, handleClose, fetchData }) {
    const notyf = new Notyf(); // Notyf instance for feedback
    
    // Input states - PRESERVED
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false); // Added state for submission feedback
    const [submitError, setSubmitError] = useState(null); // Added state for submission errors

    // Effect to populate form fields when 'product' prop changes - PRESERVED
    useEffect(() => {
        if (product) {
            setName(product.name);
            setDescription(product.description);
            setPrice(product.price);
            setSubmitError(null); // Clear errors when a new product is selected
        }
    }, [product]); // Dependency array - PRESERVED

    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent form submission - PRESERVED
        setIsSubmitting(true); // Disable button during submission
        setSubmitError(null); // Clear previous submission errors

        try {
            const token = localStorage.getItem('token'); // Token retrieval - PRESERVED

            const response = await fetch(
                `${process.env.REACT_APP_API_BASE_URL}/products/${product._id}/update`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        name,
                        description,
                        price
                    })
                }
            );

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to update product due to server error.');
            }

            // Success feedback
            notyf.success('Product updated successfully!');
            fetchData(); // Refresh product list in parent component - PRESERVED
            handleClose(); // Close modal - PRESERVED

        } catch (error) {
            console.error('Failed to update product:', error);
            setSubmitError(error.message || 'Failed to update product. Please try again.'); // Set user-friendly error message
            notyf.error(error.message || 'Error updating product.'); // Notyf error notification
        } finally {
            setIsSubmitting(false); // Enable button after submission attempt
        }
    };

    return (
        <Modal show={show} onHide={handleClose} centered backdrop="static" keyboard={false}> {/* Added centered, backdrop, and keyboard props for better UX */}
            <Modal.Header closeButton className="bg-primary text-white border-0"> {/* Styled header */}
                <Modal.Title className="fw-bold">Update Product: {product?.name}</Modal.Title> {/* Dynamic title with product name */}
            </Modal.Header>
            <Modal.Body className="p-4"> {/* Increased padding */}
                {submitError && ( // Display submission error if present
                    <Alert variant="danger" className="mb-3">
                        {submitError}
                    </Alert>
                )}
                <Form onSubmit={handleSubmit}>
                    <Form.Group controlId="updateProductName" className="mb-3">
                        <Form.Label className="fw-bold">Product Name</Form.Label>
                        <Form.Control
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="shadow-sm" // Subtle shadow
                        />
                    </Form.Group>

                    <Form.Group controlId="updateProductDescription" className="mb-3">
                        <Form.Label className="fw-bold">Description</Form.Label>
                        <Form.Control
                            as="textarea" // Use textarea for multi-line description
                            rows={3}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                            className="shadow-sm"
                        />
                    </Form.Group>

                    <Form.Group controlId="updateProductPrice" className="mb-4">
                        <Form.Label className="fw-bold">Price (PHP)</Form.Label>
                        <Form.Control
                            type="number"
                            value={price}
                            onChange={(e) => setPrice(parseFloat(e.target.value))} // Ensure price is parsed as float
                            required
                            min="0" // Prevent negative prices
                            step="0.01" // Allow decimal values
                            className="shadow-sm"
                        />
                    </Form.Group>

                    <div className="d-flex justify-content-end gap-2"> {/* Use gap-2 for spacing between buttons */}
                        <Button variant="secondary" onClick={handleClose} disabled={isSubmitting}>
                            Cancel
                        </Button>
                        <Button variant="success" type="submit" disabled={isSubmitting}> {/* Changed to success variant for update */}
                            {isSubmitting ? (
                                <>
                                    <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" className="me-1" />
                                    Saving...
                                </>
                            ) : (
                                'Save Changes'
                            )}
                        </Button>
                    </div>
                </Form>
            </Modal.Body>
        </Modal>
    );
}


// import { useState, useEffect } from 'react';
// import { Modal, Button, Form } from 'react-bootstrap';

// export default function UpdateProduct({ product, show, handleClose, fetchData }) {
//     const [name, setName] = useState('');
//     const [description, setDescription] = useState('');
//     const [price, setPrice] = useState(0);

//     useEffect(() => {
//         if (product) {
//             setName(product.name);
//             setDescription(product.description);
//             setPrice(product.price);
//         }
//     }, [product]);

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         try {
//             const token = localStorage.getItem('token');

//             const response = await fetch(
//                 `${process.env.REACT_APP_API_BASE_URL}/products/${product._id}/update`,
//                 {
//                     method: 'PUT',
//                     headers: {
//                         'Content-Type': 'application/json',
//                         'Authorization': `Bearer ${token}`
//                     },
//                     body: JSON.stringify({
//                         name,
//                         description,
//                         price
//                     })
//                 }
//             );

//             if (!response.ok) {
//                 throw new Error('Failed to update product');
//             }

//             fetchData();  // Refresh product list
//             handleClose();  // Close modal
//         } catch (error) {
//             console.error('Failed to update product:', error);
//         }
//     };

//     return (
//         <Modal show={show} onHide={handleClose} centered>
//             <Modal.Header closeButton>
//                 <Modal.Title>Update Product</Modal.Title>
//             </Modal.Header>
//             <Modal.Body>
//                 <Form onSubmit={handleSubmit}>
//                     <Form.Group controlId="productName" className="mb-3">
//                         <Form.Label>Name</Form.Label>
//                         <Form.Control
//                             type="text"
//                             value={name}
//                             onChange={(e) => setName(e.target.value)}
//                             required
//                         />
//                     </Form.Group>

//                     <Form.Group controlId="productDescription" className="mb-3">
//                         <Form.Label>Description</Form.Label>
//                         <Form.Control
//                             type="text"
//                             value={description}
//                             onChange={(e) => setDescription(e.target.value)}
//                             required
//                         />
//                     </Form.Group>

//                     <Form.Group controlId="productPrice" className="mb-3">
//                         <Form.Label>Price</Form.Label>
//                         <Form.Control
//                             type="number"
//                             value={price}
//                             onChange={(e) => setPrice(e.target.value)}
//                             required
//                         />
//                     </Form.Group>

//                     <div className="d-flex justify-content-end">
//                         <Button variant="secondary" onClick={handleClose} className="me-2">
//                             Cancel
//                         </Button>
//                         <Button variant="primary" type="submit">
//                             Save Changes
//                         </Button>
//                     </div>
//                 </Form>
//             </Modal.Body>
//         </Modal>
//     );
// }

import React, { useState } from 'react';
// Import Bootstrap components for better styling
import { Form, Button, Alert, Spinner, Container, Row, Col, Card } from 'react-bootstrap';
import { Notyf } from 'notyf'; // Re-introducing Notyf for direct user feedback

const ResetPassword = () => {
    const notyf = new Notyf(); // Notyf instance for notifications

    // State for form inputs - PRESERVED
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    // State for displaying general messages (success/error from validation or API)
    const [message, setMessage] = useState(''); // PRESERVED
    const [isSubmitting, setIsSubmitting] = useState(false); // Added for submission feedback
    const [passwordError, setPasswordError] = useState(''); // For specific password validation error

    const handleResetPassword = async (e) => {
        e.preventDefault(); // Prevent default form submission - PRESERVED
        setMessage(''); // Clear previous messages
        setPasswordError(''); // Clear specific password error
        setIsSubmitting(true); // Disable button during submission

        if (password !== confirmPassword) {
            setPasswordError('Passwords do not match.'); // Set specific error for password mismatch
            notyf.error('Passwords do not match!');
            setIsSubmitting(false);
            return;
        }

        if (password.length < 8) { // Basic password length validation
            setPasswordError('Password must be at least 8 characters long.');
            notyf.error('Password must be at least 8 characters long.');
            setIsSubmitting(false);
            return;
        }

        try {
            const token = localStorage.getItem('token'); // Token retrieval - PRESERVED
            if (!token) {
                throw new Error("Authentication token not found. Please log in again.");
            }

            const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/users/reset-password`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ newPassword: password }),
            });

            if (response.ok) {
                setMessage('Password reset successfully!'); // Success message - PRESERVED
                notyf.success('Password updated!'); // Notyf success notification
                setPassword(''); // Clear fields - PRESERVED
                setConfirmPassword(''); // Clear fields - PRESERVED
            } else {
                const errorData = await response.json();
                const apiErrorMessage = errorData.message || 'Failed to reset password due to a server error.';
                setMessage(apiErrorMessage); // API error message - PRESERVED
                notyf.error(apiErrorMessage); // Notyf error notification
            }
        } catch (error) {
            const catchErrorMessage = error.message || 'An unexpected error occurred. Please try again.';
            setMessage(catchErrorMessage); // General error message - PRESERVED
            notyf.error(catchErrorMessage); // Notyf error notification
            console.error(error); // Log error for debugging - PRESERVED
        } finally {
            setIsSubmitting(false); // Re-enable button
        }
    };

    return (
        <Container className="my-3"> {/* Use Container for consistent spacing */}
            <Row className="justify-content-center">
                <Col md={8} lg={6}>
                    <Card className="shadow-sm p-4"> {/* Modern card container */}
                        <Card.Body>
                            <h2 className="text-center mb-4 fw-bold text-dark">Change Password</h2>
                            <hr className="mb-4" />
                            <Form onSubmit={handleResetPassword}>
                                <Form.Group controlId="newPassword" className="mb-3">
                                    <Form.Label className="fw-bold">New Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        placeholder="Enter new password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        className="shadow-sm"
                                    />
                                    <Form.Text className="text-muted">
                                        Password must be at least 8 characters.
                                    </Form.Text>
                                </Form.Group>

                                <Form.Group controlId="confirmNewPassword" className="mb-4">
                                    <Form.Label className="fw-bold">Confirm New Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        placeholder="Confirm new password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                        className="shadow-sm"
                                    />
                                    {passwordError && (
                                        <Form.Text className="text-danger fw-bold">
                                            {passwordError}
                                        </Form.Text>
                                    )}
                                </Form.Group>

                                {/* General success/error message display */}
                                {message && (
                                    <Alert variant={message.includes('successfully') ? 'success' : 'danger'} className="mt-3 text-center">
                                        {message}
                                    </Alert>
                                )}

                                <Button
                                    variant="primary"
                                    type="submit"
                                    className="w-100 py-2 shadow-lg mt-3"
                                    disabled={isSubmitting || !password || !confirmPassword} // Disable if submitting or fields are empty
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" className="me-2" />
                                            Updating...
                                        </>
                                    ) : (
                                        'Reset Password'
                                    )}
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default ResetPassword;


// import React, { useState } from 'react';

// const ResetPassword = () => {
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [message, setMessage] = useState('');

//   const handleResetPassword = async (e) => {
//     e.preventDefault();

//     if (password !== confirmPassword) {
//       setMessage('Passwords do not match');
//       return;
//     }

//     try {
//       const token = localStorage.getItem('token'); 
//       const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/users/reset-password`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({ newPassword: password }),
//       });

//       if (response.ok) {
//         setMessage('Password reset successfully');
//         setPassword('');
//         setConfirmPassword('');
//       } else {
//         const errorData = await response.json();
//         setMessage(errorData.message);
//       }
//     } catch (error) {
//       setMessage('An error occurred. Please try again.');
//       console.error(error);
//     }
//   };

//   return (
//     <div className="container">
//       <h2>Reset Password</h2>
//       <form onSubmit={handleResetPassword}>
//         <div className="mb-3">
//           <label htmlFor="password" className="form-label">
//             New Password
//           </label>
//           <input
//             type="password"
//             className="form-control"
//             id="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//         </div>
//         <div className="mb-3">
//           <label htmlFor="confirmPassword" className="form-label">
//             Confirm Password
//           </label>
//           <input
//             type="password"
//             className="form-control"
//             id="confirmPassword"
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//             required
//           />
//         </div>
//         {message && <div className="alert alert-danger">{message}</div>}
//         <button type="submit" className="btn btn-primary">
//           Reset Password
//         </button>
//       </form>
//     </div>
//   );
// };

// export default ResetPassword;

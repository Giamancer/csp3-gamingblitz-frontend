import { useState, useEffect, useContext } from 'react';
// Import necessary React Bootstrap components for styling
import { Form, Button, Container, Row, Col, Card } from 'react-bootstrap';
import { Navigate, Link } from 'react-router-dom';
import UserContext from '../context/UserContext';
import Swal from 'sweetalert2'; // Import SweetAlert2 for modern alerts

export default function Login() {

    const { user, login } = useContext(UserContext); // Removed token, setUser as they are not used in JSX or functions

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isActive, setIsActive] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

 
    useEffect(() => {
        setIsActive(email !== '' && password !== '');
    }, [email, password]);


    async function authenticate(e) {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}/users/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (data.access) {
                login(data.access); // save token and trigger user fetch in context

                setEmail('');
                setPassword('');
                // Replaced alert() with Swal.fire() for success
                Swal.fire({
                    title: 'Login Successful!',
                    text: 'You are now logged in.',
                    icon: 'success',
                    timer: 1500, // Auto-close after 1.5 seconds
                    showConfirmButton: false // Hide confirmation button for auto-closing alert
                });
            } else if (data.message === 'Incorrect email or password') {
                // Replaced alert() with Swal.fire() for incorrect credentials
                Swal.fire({
                    title: 'Authentication Failed',
                    text: 'Incorrect email or password. Please try again.',
                    icon: 'error'
                });
            } else {
                // Replaced alert() with Swal.fire() for email not existing
                Swal.fire({
                    title: 'Error',
                    text: `${email} does not exist.`,
                    icon: 'error'
                });
            }
        } catch (error) {
            // Replaced alert() with Swal.fire() for network/server error
            Swal.fire({
                title: 'Network Error',
                text: 'An error occurred. Please try again later.',
                icon: 'error'
            });
            console.error('Login error:', error);
        } finally {
            setIsSubmitting(false);
        }
    }

    if (user.id !== null) {
        return <Navigate to="/products" />;
    }

    // --- Start of Visual Design Changes ---
    // The JSX structure is updated to be modern and centered using React Bootstrap components.
    return (
        <Container className="my-5 d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
            <Row className="w-100 justify-content-center">
                <Col xs={12} md={8} lg={6} xl={5}>
                    <Card className="shadow-lg p-4">
                        <Card.Body>
                            <h1 className="text-center mb-4 text-primary fw-bold">Login</h1>

                            <Form onSubmit={authenticate}>
                                <Form.Group className="mb-3" controlId="userEmail"> {/* Renamed id for consistency */}
                                    <Form.Label>Email address</Form.Label>
                                    <Form.Control
                                        type="email"
                                        placeholder="Enter email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                    <Form.Text className="text-muted">
                                        We'll never share your email with anyone else.
                                    </Form.Text>
                                </Form.Group>

                                <Form.Group className="mb-4" controlId="password"> {/* Added mb-4 for more space */}
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        placeholder="Password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </Form.Group>

                                <Button
                                    variant={isActive ? 'primary' : 'secondary'} // Changed danger to secondary for disabled state
                                    type="submit"
                                    disabled={!isActive || isSubmitting}
                                    className="w-100 mb-3" // Make button full width and add bottom margin
                                >
                                    {isSubmitting ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                            Logging in...
                                        </>
                                    ) : (
                                        'Login'
                                    )}
                                </Button>

                                {/* Added a link to registration page for better UX */}
                                <div className="text-center text-muted">
                                    Don't have an account? <Link to="/register">Register here</Link>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

// import { useState, useEffect, useContext } from 'react';
// import { Form, Button } from 'react-bootstrap';
// import { Navigate } from 'react-router-dom';
// import UserContext from '../context/UserContext';

// export default function Login() {
//   const { user, login, token, setUser } = useContext(UserContext);

//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [isActive, setIsActive] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   useEffect(() => {
//     setIsActive(email !== '' && password !== '');
//   }, [email, password]);

//   async function authenticate(e) {
//     e.preventDefault();
//     setIsSubmitting(true);

//     try {
//       const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}/users/login`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();

//       if (data.access) {
//         login(data.access); // save token and trigger user fetch in context

//         setEmail('');
//         setPassword('');
//         alert('You are now logged in');
//       } else if (data.message === 'Incorrect email or password') {
//         alert('Incorrect email or password');
//       } else {
//         alert(`${email} does not exist`);
//       }
//     } catch (error) {
//       alert('An error occurred. Please try again later.');
//       console.error('Login error:', error);
//     } finally {
//       setIsSubmitting(false);
//     }
//   }

//   // Redirect if already logged in
//   if (user.id !== null) {
//     return <Navigate to="/products" />;
//   }

//   return (
//     <Form onSubmit={authenticate}>
//       <h1 className="my-5 text-center">Login</h1>

//       <Form.Group>
//         <Form.Label>Email address</Form.Label>
//         <Form.Control
//           type="email"
//           placeholder="Enter email"
//           required
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />
//       </Form.Group>

//       <Form.Group className="mb-3">
//         <Form.Label>Password</Form.Label>
//         <Form.Control
//           type="password"
//           placeholder="Password"
//           required
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />
//       </Form.Group>

//       <Button
//         variant={isActive ? 'primary' : 'danger'}
//         type="submit"
//         disabled={!isActive || isSubmitting}
//       >
//         {isSubmitting ? 'Logging in...' : 'Login'}
//       </Button>
//     </Form>
//   );
// }

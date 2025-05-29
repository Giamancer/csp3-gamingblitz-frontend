import { useState, useEffect, useContext } from 'react';
// Import additional Bootstrap components for a modern layout
import { Container, Row, Col, Card, Spinner, Alert } from 'react-bootstrap';
import { Navigate } from 'react-router-dom';

import UserContext from '../context/UserContext'; // PRESERVED
import ResetPassword from '../components/ResetPassword'; // PRESERVED

export default function Profile() {
    const { user } = useContext(UserContext); // User context - PRESERVED
    const [details, setDetails] = useState({}); // User details state - PRESERVED
    const [loading, setLoading] = useState(true); // Added loading state for better UX
    const [error, setError] = useState(null); // Added error state for better UX

    useEffect(() => {
        setLoading(true); // Set loading true at start of fetch
        setError(null); // Clear previous errors

        fetch(`${process.env.REACT_APP_API_BASE_URL}/users/details`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })
        .then(res => {
            if (!res.ok) {
                // If response is not ok, throw an error
                throw new Error(`HTTP error! Status: ${res.status}`);
            }
            return res.json();
        })
        .then(data => {
            console.log(data); // Debug log - PRESERVED

            if (data && typeof data === 'object' && data.email) { // Check for valid data structure
                setDetails(data);
                setLoading(false); // Set loading false on success
            } else {
                // Handle cases where data might be malformed or user not found as per original logic
                const errorMessage = data.error === "User not found"
                    ? "User not found. Please log in again or contact the administrator."
                    : "Something went wrong. Kindly contact us for assistance.";
                setError(errorMessage);
                // alert(errorMessage); // Original alert logic, moved to error state
                setLoading(false);
            }
        })
        .catch(err => {
            console.error("Error fetching user details:", err);
            setError("Failed to load profile details. Please try again or refresh the page.");
            // alert("Something went wrong, kindly contact us for assistance."); // Original alert logic
            setLoading(false);
        });
    }, []); // Dependency array - PRESERVED

    // If user is not logged in, redirect
    if (user.id === null) {
        return <Navigate to="/courses" />; // Redirection logic - PRESERVED
    }

    // --- Loading State Display ---
    if (loading) {
        return (
            <Container className="my-5 py-5 text-center d-flex flex-column justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
                <Spinner animation="border" variant="primary" className="mb-3" style={{ width: '3rem', height: '3rem' }} />
                <p className="lead text-muted">Loading your profile...</p>
            </Container>
        );
    }

    // --- Error State Display ---
    if (error) {
        return (
            <Container className="my-5 py-5 text-center">
                <Alert variant="danger" className="shadow-sm">
                    <Alert.Heading>Profile Load Error</Alert.Heading>
                    <p>{error}</p>
                    <hr />
                    <p className="mb-0">Please ensure you are logged in correctly.</p>
                </Alert>
            </Container>
        );
    }

    // --- Main Profile Display (Modernized) ---
    return (
        <Container className="my-5 py-5">
            <h1 className="text-center mb-5 display-4 fw-bold text-primary">Your Profile</h1>

            <Row className="justify-content-center mb-5">
                <Col md={8} lg={6}>
                    <Card className="shadow-lg border-0"> {/* Modern card with no border and shadow */}
                        <Card.Body className="p-5">
                            <h2 className="mb-4 text-center text-dark">Personal Information</h2>
                            <hr className="mb-4" />

                            <Row className="mb-3">
                                <Col xs={12} md={4} className="text-md-end text-start fw-bold text-muted">Full Name:</Col>
                                <Col xs={12} md={8} className="text-md-start text-start lead">{`${details.firstName || ''} ${details.lastName || ''}`}</Col>
                            </Row>
                            <Row className="mb-3">
                                <Col xs={12} md={4} className="text-md-end text-start fw-bold text-muted">Email:</Col>
                                <Col xs={12} md={8} className="text-md-start text-start lead">{details.email || ''}</Col>
                            </Row>
                            <Row className="mb-3">
                                <Col xs={12} md={4} className="text-md-end text-start fw-bold text-muted">Mobile No.:</Col>
                                <Col xs={12} md={8} className="text-md-start text-start lead">{details.mobileNo || ''}</Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row className="justify-content-center">
                <Col md={8} lg={6}>
                    <Card className="shadow-lg border-0"> {/* Card for password reset */}
                        <Card.Body className="p-5">
                            <h2 className="mb-4 text-center text-dark">Password Settings</h2>
                            <hr className="mb-4" />
                            <ResetPassword /> {/* ResetPassword Component - PRESERVED */}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

// import { useState, useEffect, useContext } from 'react';
// import { Container, Row, Col } from 'react-bootstrap';
// import { Navigate } from 'react-router-dom';

// import UserContext from '../context/UserContext';
// import ResetPassword from '../components/ResetPassword';

// export default function Profile(){

//     const { user } = useContext(UserContext);

//     const [details,setDetails] = useState({});

//     useEffect(() => {
// 	    fetch(`${process.env.REACT_APP_API_BASE_URL}/users/details`, {
// 			headers: {
// 				Authorization: `Bearer ${ localStorage.getItem('token') }`
// 			}
// 		})
// 		.then(res => res.json())
// 		.then(data => {
// 			console.log(data)
// 			// Set the user states values with the user details upon successful login.
// 			if (typeof data !== undefined) {

// 				setDetails(data);

// 			} else if (data.error === "User not found") {

// 				alert("User not found, please check if you're logged in or contact the administrator.");

// 			} else {

// 				alert("Something went wrong, kindly contact us for assistance.");

// 			}
// 	    });
//     }, [])

// 	return (
//         (user.id === null) ?
// 	        <Navigate to="/courses" />
// 	        :
// 	        <>
// 	        	<Row>
// 					<Col className="mt-5 p-5 bg-primary text-white">
// 						<h1 className="mb-5 ">Profile</h1>
// 						<h2 className="mt-3">{`${details.firstName} ${details.lastName}`}</h2>
// 						<hr />
// 						<h4>Contacts</h4>
// 						<ul>
// 							<li>Email: {details.email}</li>
// 							<li>Mobile No: {details.mobileNo}</li>
// 						</ul>
// 					</Col>
// 	        	</Row>
// 	        	<Row className='pt-4 mt-4'>
// 	        		<Col>
// 	        			<ResetPassword />
// 	        		</Col>
// 	        	</Row>
		        
// 	        </>
			
// 	)

// }
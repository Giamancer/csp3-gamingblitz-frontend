//import Container from 'react-bootstrap/Container';
//import Navbar from 'react-bootstrap/Navbar';
//import Nav from 'react-bootstrap/Nav';
import { Navbar, Nav, Container, Offcanvas } from 'react-bootstrap'; // Added Offcanvas
import { Link, NavLink } from 'react-router-dom';
//import { useContext } from 'react';
import { useState, useContext } from 'react'; // Keep useState for Offcanvas
import UserContext from '../context/UserContext';

export default function AppNavbar() {
  const { user } = useContext(UserContext);
  const [showOffcanvas, setShowOffcanvas] = useState(false); // State for Offcanvas

  const handleCloseOffcanvas = () => setShowOffcanvas(false);
  const handleShowOffcanvas = () => setShowOffcanvas(true);

    return (
        // The Navbar itself will stretch full width
        <Navbar expand="lg" bg="light" variant="light" className="py-3 shadow-sm">
            {/* This Container is for the inner content of the Navbar */}
            {/* It will automatically center itself because it's a standard Bootstrap Container */}
            <Container>
                {/* Brand/Logo on the far left */}
                {/* Use NavLink directly on Navbar.Brand for correct routing */}
                <Navbar.Brand as={NavLink} to="/" className="fw-bold fs-4 text-primary">
                    Zuitt Booking {/* Your logo/brand name */}
                </Navbar.Brand>

                {/* Navbar Toggler for small screens (Hamburger icon) */}
                {/* We'll use Offcanvas for better mobile UX */}
                <Navbar.Toggle
                    aria-controls="responsive-navbar-nav" // Unique ID for offcanvas
                    onClick={handleShowOffcanvas} // Toggle Offcanvas
                />

                {/* Offcanvas component for responsive navigation */}
                <Navbar.Offcanvas
                    id="responsive-navbar-nav" // Must match aria-controls
                    aria-labelledby="offcanvasNavbarLabel"
                    placement="end" // Slides from the right
                    show={showOffcanvas} // Controlled by state
                    onHide={handleCloseOffcanvas} // Close on hide
                >
                    <Offcanvas.Header closeButton>
                        <Offcanvas.Title id="offcanvasNavbarLabel">Navigation</Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>
                        {/* Nav links pushed to the right using ms-auto */}
                        {/* The NavLink 'exact' prop is now 'end' in react-router-dom v6 */}
                        <Nav className="ms-auto text-center" onClick={handleCloseOffcanvas}> {/* Close Offcanvas on link click */}
                            <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
                            <Nav.Link as={NavLink} to="/products">Products</Nav.Link>

                            {(user.id !== null) ? // If user is logged in
                                user.isAdmin
                                    ? // Admin Links
                                    <>
                                        <Nav.Link as={NavLink} to="/addProduct">Add Product</Nav.Link>
                                        <Nav.Link as={NavLink} to="/userOrders">User Orders</Nav.Link>
                                        <Nav.Link as={NavLink} to="/profile">Profile</Nav.Link> {/* Admin can also view profile */}
                                        <Nav.Link as={NavLink} to="/logout">Logout</Nav.Link>
                                    </>
                                    : // Regular User Links
                                    <>
                                        <Nav.Link as={NavLink} to="/cart">Cart</Nav.Link>
                                        <Nav.Link as={NavLink} to="/profile">Profile</Nav.Link>
                                        <Nav.Link as={NavLink} to="/userOrders">My Orders</Nav.Link> {/* Added for regular users too */}
                                        <Nav.Link as={NavLink} to="/logout">Logout</Nav.Link>
                                    </>
                                : // If user is not logged in
                                <>
                                    <Nav.Link as={NavLink} to="/register">Register</Nav.Link>
                                    <Nav.Link as={NavLink} to="/login">Login</Nav.Link>
                                    {/* You might want to remove /cart from non-logged in users or link to a guest cart if supported */}
                                    {/* For now, keeping it as per your App.js routes, but typically cart is after login or requires guest cart logic */}
                                    <Nav.Link as={NavLink} to="/cart">Cart</Nav.Link>
                                </>
                            }
                        </Nav>
                    </Offcanvas.Body>
                </Navbar.Offcanvas>
            </Container>
        </Navbar>
    );
}

//   return (
//     <Navbar expand="lg" className="bg-light">
//       <Container className="ms-0">
//         <Navbar.Brand href="#home">Zuitt Booking</Navbar.Brand>
//         <Navbar.Toggle aria-controls="basic-navbar-nav" />
//         <Navbar.Collapse id="basic-navbar-nav">
//           <Nav className="me-auto">
//             <Nav.Link as={NavLink} to="/" exact="true">Home</Nav.Link>
//             <Nav.Link as={NavLink} to="/products" exact="true">Products</Nav.Link>

//             {user?.id !== null && (
//               <>
//                 {/* Show Cart link for all logged-in users */}
//                 <Nav.Link as={NavLink} to="/cart" exact="true">Cart</Nav.Link>
//               </>
//             )}

//             {(user?.id !== null) ? 
//               user.isAdmin 
//                 ? (
//                   <>
//                     {/* Admin sees only Logout */}
//                     <Nav.Link as={Link} to="/logout">Logout</Nav.Link>
//                   </>
//                 ) : (
//                   <>
//                     {/* Normal logged-in user sees Profile, Cart, Logout */}
//                     <Nav.Link as={NavLink} to="/profile" exact="true">Profile</Nav.Link>
//                     <Nav.Link as={NavLink} to="/logout" exact="true">Logout</Nav.Link>
//                   </>
//                 )
//               : (
//                 <>
//                   <Nav.Link as={NavLink} to="/login" exact="true">Login</Nav.Link>
//                   <Nav.Link as={NavLink} to="/register" exact="true">Register</Nav.Link>
//                 </>
//               )
//             }
//           </Nav>
//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   );
// }

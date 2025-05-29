import { Container, Row, Col } from 'react-bootstrap';

export default function Footer() {
    const currentYear = new Date().getFullYear(); // Get the current year dynamically

    return (
        <footer className="bg-dark text-white py-4 mt-auto"> {/* bg-dark for dark background, text-white for light text, py-4 for padding, mt-auto for pushing to bottom */}
            <Container>
                <Row className="justify-content-center text-center">
                    <Col md={8}>
                        <p className="mb-0">&copy; {currentYear} Your E-Commerce Store. All rights reserved.</p>
                        <p className="mb-0 mt-2">
                            <a href="/privacy-policy" className="text-white text-decoration-none mx-2 hover-underline">Privacy Policy</a> |
                            <a href="/terms-of-service" className="text-white text-decoration-none mx-2 hover-underline">Terms of Service</a>
                        </p>
                        {/* Optional: Social Media Icons */}
                        <div className="mt-3">
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white mx-2 fs-4">
                                <i className="bi bi-facebook"></i> {/* Requires Bootstrap Icons */}
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white mx-2 fs-4">
                                <i className="bi bi-twitter"></i>
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white mx-2 fs-4">
                                <i className="bi bi-instagram"></i>
                            </a>
                        </div>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
}
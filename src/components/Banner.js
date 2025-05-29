// import Button from 'react-bootstrap/Button';
// Bootstrap grid system components
// import Row from 'react-bootstrap/Row';
// import Col from 'react-bootstrap/Col';
// Destructured modules
import { Button, Row, Col, Container } from 'react-bootstrap'; // Import Container
import { Link } from 'react-router-dom';

export default function Banner({ data }) {
    const { title, content, destination, buttonLabel } = data;

    return (
        // Use a Container to control max-width and centering
        // Add mt-5 for margin-top, and text-center to center content within the column
        <Container className="my-5 text-center"> {/* Added my-5 for margin-top/bottom */}
            <Row className="justify-content-center align-items-center"> {/* Center the column horizontally */}
                <Col xs={12} md={8} lg={6}> {/* Adjust column width for responsiveness */}
                    <h1 className="display-4 fw-bold mb-3">{title}</h1> {/* display-4 for large heading, fw-bold for bold, mb-3 for margin-bottom */}
                    <p className="lead mb-4">{content}</p> {/* lead for larger text, mb-4 for margin-bottom */}
                    
                    {/* Use Bootstrap's Button component for styling and consistency */}
                    {/* Wrap the Link in a Button to get Bootstrap styles */}
                    <Button as={Link} to={destination} variant="primary" size="lg" className="px-5 py-3">
                        {buttonLabel}
                    </Button>
                </Col>
            </Row>
        </Container>
    );
}

// export default function Banner({data}) {
//         const {title, content, destination, buttonLabel} = data;
// 	return (
//         <Row>
//             <Col>
//                 <h1>{title}</h1>
//                 <p>{content}</p>
//                 <Link variant="primary"to={destination}>{buttonLabel}</Link>
//             </Col>
//         </Row>
// 	)
// }
import { Row, Col, Card } from 'react-bootstrap';

export default function Highlights() {
    return (
        // Add padding-top and padding-bottom to the row
        // Add text-center to center the content horizontally on smaller screens
        <Row className="py-5 text-center g-4"> {/* g-4 for gutter space between columns */}
            {/* First Highlight Card */}
            <Col xs={12} md={4}>
                <Card className="h-100 shadow border-0 d-flex flex-column"> {/* h-100 for equal height, shadow-sm, border-0, d-flex/flex-column for internal content alignment */}
                    <Card.Body className="p-4 d-flex flex-column justify-content-between"> {/* p-4 for internal padding */}
                        <Card.Title className="mb-3">
                            <h2 className="fw-bold text-primary">Shop from Home</h2> {/* fw-bold for bold, text-primary for theme color */}
                        </Card.Title>
                        <Card.Text className="text-muted flex-grow-1"> {/* text-muted for lighter text, flex-grow-1 to push content */}
                            Enjoy a seamless shopping experience right from the comfort of your home. Browse thousands of quality products, get exclusive deals, and have your items delivered to your doorstep.
                        </Card.Text>
                        {/* You might add a link or button here if applicable */}
                        {/* <Card.Link href="#" className="mt-3">Learn More</Card.Link> */}
                    </Card.Body>
                </Card>
            </Col>

            {/* Second Highlight Card */}
            <Col xs={12} md={4}>
                <Card className="h-100 shadow border-0 d-flex flex-column">
                    <Card.Body className="p-4 d-flex flex-column justify-content-between">
                        <Card.Title className="mb-3">
                            <h2 className="fw-bold text-success">Affordable Prices</h2> {/* Using text-success for a different color */}
                        </Card.Title>
                        <Card.Text className="text-muted flex-grow-1">
                            We believe shopping shouldn't break the bank. Discover daily deals, seasonal sales, and budget-friendly options without compromising on quality.
                        </Card.Text>
                        {/* <Card.Link href="#" className="mt-3">Browse Deals</Card.Link> */}
                    </Card.Body>
                </Card>
            </Col>

            {/* Third Highlight Card */}
            <Col xs={12} md={4}>
                <Card className="h-100 shadow border-0 d-flex flex-column">
                    <Card.Body className="p-4 d-flex flex-column justify-content-between">
                        <Card.Title className="mb-3">
                            <h2 className="fw-bold text-info">Fast & Reliable Delivery</h2> {/* Using text-info for another color */}
                        </Card.Title>
                        <Card.Text className="text-muted flex-grow-1">
                            Our trusted couriers make sure your purchases arrive on time, every time. Track your orders in real time and enjoy worry-free shipping anywhere in the country.
                        </Card.Text>
                        {/* <Card.Link href="#" className="mt-3">Track Your Order</Card.Link> */}
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    );
}

// import { Row, Col, Card } from 'react-bootstrap';

// export default function Highlights() {
// 	return (
// 		<Row className="mt-3 mb-3">
// 		    <Col xs={12} md={4}>
// 		        <Card className="cardHighlight p-3">
// 		            <Card.Body>
// 		                <Card.Title>
// 		                    <h2>Shop from Home</h2>
// 		                </Card.Title>
// 		                <Card.Text>
// 		                    Enjoy a seamless shopping experience right from the comfort of your home. Browse thousands of quality products, get exclusive deals, and have your items delivered to your doorstep.
// 		                </Card.Text>
// 		            </Card.Body>
// 		        </Card>
// 		    </Col>
// 		    <Col xs={12} md={4}>
// 		        <Card className="cardHighlight p-3">
// 		            <Card.Body>
// 		                <Card.Title>
// 		                    <h2>Affordable Prices</h2>
// 		                </Card.Title>
// 		                <Card.Text>
// 		                    We believe shopping shouldn't break the bank. Discover daily deals, seasonal sales, and budget-friendly options without compromising on quality.
// 		                </Card.Text>
// 		            </Card.Body>
// 		        </Card>
// 		    </Col>
// 		    <Col xs={12} md={4}>
// 		        <Card className="cardHighlight p-3">
// 		            <Card.Body>
// 		                <Card.Title>
// 		                    <h2>Fast & Reliable Delivery</h2>
// 		                </Card.Title>
// 		                <Card.Text>
// 		                    Our trusted couriers make sure your purchases arrive on time, every time. Track your orders in real time and enjoy worry-free shipping anywhere in the country.
// 		                </Card.Text>
// 		            </Card.Body>
// 		        </Card>
// 		    </Col>
// 		</Row>
// 	);
// }

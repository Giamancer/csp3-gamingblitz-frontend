import { Row, Col, Card } from 'react-bootstrap';

export default function Highlights() {
	return (
		<Row className="mt-3 mb-3">
		    <Col xs={12} md={4}>
		        <Card className="cardHighlight p-3">
		            <Card.Body>
		                <Card.Title>
		                    <h2>Shop from Home</h2>
		                </Card.Title>
		                <Card.Text>
		                    Enjoy a seamless shopping experience right from the comfort of your home. Browse thousands of quality products, get exclusive deals, and have your items delivered to your doorstep.
		                </Card.Text>
		            </Card.Body>
		        </Card>
		    </Col>
		    <Col xs={12} md={4}>
		        <Card className="cardHighlight p-3">
		            <Card.Body>
		                <Card.Title>
		                    <h2>Affordable Prices</h2>
		                </Card.Title>
		                <Card.Text>
		                    We believe shopping shouldn't break the bank. Discover daily deals, seasonal sales, and budget-friendly options without compromising on quality.
		                </Card.Text>
		            </Card.Body>
		        </Card>
		    </Col>
		    <Col xs={12} md={4}>
		        <Card className="cardHighlight p-3">
		            <Card.Body>
		                <Card.Title>
		                    <h2>Fast & Reliable Delivery</h2>
		                </Card.Title>
		                <Card.Text>
		                    Our trusted couriers make sure your purchases arrive on time, every time. Track your orders in real time and enjoy worry-free shipping anywhere in the country.
		                </Card.Text>
		            </Card.Body>
		        </Card>
		    </Col>
		</Row>
	);
}

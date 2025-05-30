import { Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// Map product names to image filenames
const productImageMap = {
    "Logitech G502 Hero": "logitech-g502-hero.jpg",
    "Logitech F310 Gamepad": "logitech-f310-gamepad.jpg",
    "Logitech F313 Gamepad": "logitech-f313-gamepad.jpg",
    "Glorious Gaming Panda Mechanical": "glorious-gaming-panda-mechanical.jpg",
    "Razer Basilisk X": "razer-basilisk-x.jpg"
};

export default function PreviewProduct(props) {
    const { breakPoint, data } = props;
    const { _id, name, description, price } = data;

    // Get the image filename using product name; fallback if not found
    const imageFileName = productImageMap[name] || "placeholder.jpg";
    const imageUrl = `/product-images/${imageFileName}`;

    return (
        <Col xs={12} md={breakPoint} className="mb-4">
            <Card className="h-100 shadow-lg border-0 d-flex flex-column transition-ease">
                <Card.Img
                    variant="top"
                    src={imageUrl}
                    alt={name}
                    className="p-3"
                    style={{ objectFit: 'contain', maxHeight: '200px' }}
                />

                <Card.Body className="flex-grow-1 d-flex flex-column">
                    <Card.Title className="text-center mb-3">
                        <Link to={`/products/${_id}`} className="text-decoration-none text-primary fs-5 fw-bold hover-underline">
                            {name}
                        </Link>
                    </Card.Title>
                    <Card.Text className="text-muted text-center flex-grow-1 overflow-hidden" style={{ fontSize: '0.9rem' }}>
                        {description.substring(0, 70)}...
                    </Card.Text>
                </Card.Body>

                <Card.Footer className="bg-white border-top-0 pt-0 text-center">
                    <h5 className="text-danger fw-bold mb-3">
                        ₱{price.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}
                    </h5>
                    <Link to={`/products/${_id}`} className="btn btn-outline-primary btn-sm w-100 stretched-link shadow-sm">
                        View Details
                    </Link>
                </Card.Footer>
            </Card>
        </Col>
    );
}

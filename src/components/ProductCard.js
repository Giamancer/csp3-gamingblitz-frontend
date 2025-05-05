import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function ProductCard({ productProp }) {
    const { _id, name, description, price } = productProp;

    return (
        <Card className="mb-3">
            <Card.Body>
                {/* Product Name */}
                <Card.Title className="text-center text-primary text-uppercase">
                    {name}
                </Card.Title>

                {/* Product Description */}
                <Card.Text>
                    {description}
                </Card.Text>

                {/* Product Price */}
                <Card.Text className="fw-bold" style={{ color: 'orange' }}>
                    PHP {price}
                </Card.Text>

                {/* Details Button */}
                <Link className="btn btn-primary w-100" to={`/products/${_id}`}>
                    Details
                </Link>
            </Card.Body>
        </Card>
    );
}

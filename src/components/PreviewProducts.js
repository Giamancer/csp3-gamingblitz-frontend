import { Col, Card, Button } from 'react-bootstrap'; // Added Button for consistent styling
import { Link } from 'react-router-dom'; // PRESERVED

export default function PreviewProduct(props) {
    const { breakPoint, data } = props; // Props destructuring - PRESERVED
    const { _id, name, description, price } = data; // Data destructuring - PRESERVED

    return (
        <Col xs={12} md={breakPoint} className="mb-4"> {/* Added mb-4 for spacing between cards */}
            <Card className="h-100 shadow-lg border-0 d-flex flex-column transition-ease"> {/* Modern card styling: full height, shadow, no border, flex column, transition */}
                {/* Optional: Add a Card.Img for product images here if you have them */}
                {/* <Card.Img variant="top" src={imageUrl} alt={name} className="p-3" style={{ objectFit: 'contain', maxHeight: '200px' }} /> */}

                <Card.Body className="flex-grow-1 d-flex flex-column"> {/* Flex grow to occupy available space */}
                    <Card.Title className="text-center mb-3">
                        <Link to={`/products/${_id}`} className="text-decoration-none text-primary fs-5 fw-bold hover-underline"> {/* Styled link for title */}
                            {name}
                        </Link>
                    </Card.Title>
                    <Card.Text className="text-muted text-center flex-grow-1 overflow-hidden" style={{ fontSize: '0.9rem' }}> {/* Smaller, muted description, overflow hidden */}
                        {description.substring(0, 70)}... {/* Truncate description for preview */}
                    </Card.Text>
                </Card.Body>

                <Card.Footer className="bg-white border-top-0 pt-0 text-center"> {/* Styled footer, no top border, no padding top */}
                    <h5 className="text-danger fw-bold mb-3">
                        ₱{price.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')} {/* Format price for currency */}
                    </h5>
                    <Link to={`/products/${_id}`} className="btn btn-outline-primary btn-sm w-100 stretched-link shadow-sm"> {/* Styled button, small, full width, stretched link */}
                        View Details
                    </Link>
                </Card.Footer>
            </Card>
        </Col>
    );
}


// import { Col, Card } from 'react-bootstrap';
// import { Link } from 'react-router-dom';

// export default function PreviewProduct(props) {
//     const { breakPoint, data } = props;
//     const { _id, name, description, price } = data;

//     return (
//         <Col xs={12} md={breakPoint}>
//             <Card className="cardHighlight mx-2">
//                 <Card.Body>
//                     <Card.Title className="text-center">
//                         <Link to={`/products/${_id}`}>{name}</Link>
//                     </Card.Title>
//                     <Card.Text>{description}</Card.Text>
//                 </Card.Body>
//                 <Card.Footer>
//                     <h5 className="text-center">₱{price}</h5>
//                     <Link className="btn btn-primary d-block" to={`/products/${_id}`}>
//                         Details
//                     </Link>
//                 </Card.Footer>
//             </Card>
//         </Col>
//     );
// }

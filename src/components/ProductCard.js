import React from 'react';
// Added Button for styling the link as a proper Bootstrap button
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function ProductCard({ productProp }) {
    // Destructure productProp. Assuming 'imageUrl' can now be passed.
    // If imageUrl is not available from your backend, you can remove it here
    // or provide a default placeholder image.
    const { _id, name, description, price, imageUrl } = productProp;

    // Fallback image if imageUrl is not provided or is invalid
    const defaultImageUrl = 'https://placehold.co/300x200';

    return (
        // Use a Card that stretches to full height in its column, adds shadow, and no border
        // d-flex flex-column is crucial for pushing the button to the bottom consistently
        <Card className="h-100 shadow-sm border-0 d-flex flex-column">
            {/* Product Image */}
            {/* Added Card.Img for product images */}
            <Card.Img
                variant="top"
                src={imageUrl || defaultImageUrl} // Use provided imageUrl or fallback
                alt={name} // Alt text for accessibility
                style={{
                    height: '200px', // Fixed height for image consistency
                    objectFit: 'cover', // Ensures image covers the area without distortion
                    borderTopLeftRadius: '0.3rem', // Match Card's border-radius
                    borderTopRightRadius: '0.3rem'
                }}
            />

            <Card.Body className="p-3 d-flex flex-column"> {/* Added padding and flex for layout */}
                {/* Product Name */}
                {/* Modernized title styling: bold, slightly larger, and truncated if too long */}
                <Card.Title className="text-center fw-bold fs-5 mb-2 text-truncate">
                    {name}
                </Card.Title>

                {/* Product Description */}
                {/* Added text-muted, small, and truncation for consistency in height */}
                <Card.Text className="text-muted small mb-3 flex-grow-1" style={{ maxHeight: '75px', overflow: 'hidden' }}>
                    {/* Basic JS truncation logic for display consistency */}
                    {description.length > 100 ? description.substring(0, 97) + '...' : description}
                </Card.Text>

                {/* Product Price */}
                {/* Modernized price styling: larger font, primary color, formatted to 2 decimal places */}
                <Card.Text className="fw-bold fs-4 mb-3 text-primary">
                    ₱{price.toFixed(2)} {/* Ensure price is always formatted */}
                </Card.Text>

                {/* Details Button */}
                {/* Kept your partner's d-grid gap-2 wrapper */}
                <div className="d-grid gap-2 mt-auto"> {/* Added mt-auto here to push the div to the bottom */}
                    <Button
                        as={Link} // Render the Button as a Link component
                        className="w-100" // Ensure button takes full width within the grid gap
                        variant="primary" // Changed from outline-primary to solid primary for modern look
                        to={`/products/${_id}`}
                    >
                        Details
                    </Button>
                </div>
                {/* Removed Add to Cart button - as per your partner's code */}
            </Card.Body>
        </Card>
    );
}

// import React from 'react';
// import { Card } from 'react-bootstrap';
// import { Link } from 'react-router-dom';

// export default function ProductCard({ productProp }) {
//   const { _id, name, description, price } = productProp;

//   return (
//     <Card className="mb-3">
//       <Card.Body>
//         <Card.Title className="text-center text-primary text-uppercase">
//           {name}
//         </Card.Title>
//         <Card.Text>{description}</Card.Text>
//         <Card.Text className="fw-bold" style={{ color: 'orange' }}>
//           PHP {price}
//         </Card.Text>

//         <div className="d-grid gap-2">
//           <Link className="btn btn-outline-primary" to={`/products/${_id}`}>
//             Details
//           </Link>
//           {/* Removed Add to Cart button */}
//         </div>
//       </Card.Body>
//     </Card>
//   );
// }

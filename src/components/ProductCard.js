import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import productImageMap from './ProductImageMap';

export default function ProductCard({ productProp }) {
    const { _id, name, description, price } = productProp;

    // Get image URL from map, fallback to placeholder
    // Ensure image URL is relative to public folder root
    const imageUrl = productImageMap[name] || 'https://placehold.co/300x200';

    return (
        <Card className="h-100 shadow-sm border-0 d-flex flex-column">
            <Card.Img
                variant="top"
                src={imageUrl}
                alt={name}
                style={{
                    height: '200px',
                    objectFit: 'cover',
                    borderTopLeftRadius: '0.3rem',
                    borderTopRightRadius: '0.3rem'
                }}
                onError={(e) => {
                    e.target.onerror = null; // Prevent loop
                    e.target.src = 'https://placehold.co/300x200'; // Fallback image if broken
                }}
            />

            <Card.Body className="p-3 d-flex flex-column">
                <Card.Title className="text-center fw-bold fs-5 mb-2 text-truncate">
                    {name}
                </Card.Title>

                <Card.Text className="text-muted small mb-3 flex-grow-1" style={{ maxHeight: '75px', overflow: 'hidden' }}>
                    {description.length > 100 ? description.substring(0, 97) + '...' : description}
                </Card.Text>

                <Card.Text className="fw-bold fs-4 mb-3 text-primary">
                    ₱{price.toFixed(2)}
                </Card.Text>

                <div className="d-grid gap-2 mt-auto">
                    <Button
                        as={Link}
                        className="w-100"
                        variant="primary"
                        to={`/products/${_id}`}
                    >
                        Details
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
}

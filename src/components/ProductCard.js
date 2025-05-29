import React from 'react';
import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function ProductCard({ productProp }) {
  const { _id, name, description, price } = productProp;

  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title className="text-center text-primary text-uppercase">
          {name}
        </Card.Title>
        <Card.Text>{description}</Card.Text>
        <Card.Text className="fw-bold" style={{ color: 'orange' }}>
          PHP {price}
        </Card.Text>

        <div className="d-grid gap-2">
          <Link className="btn btn-outline-primary" to={`/products/${_id}`}>
            Details
          </Link>
          {/* Removed Add to Cart button */}
        </div>
      </Card.Body>
    </Card>
  );
}

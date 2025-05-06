import { useState } from 'react';
import { Button } from 'react-bootstrap';
import { Notyf } from 'notyf';

export default function ArchiveProduct({ product, isActive, fetchData }) {

    const notyf = new Notyf();
    const [productId] = useState(product._id);

    const archiveToggle = () => {

        fetch(`${process.env.REACT_APP_API_BASE_URL}/products/${productId}/archive`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })
            .then(res => res.json())
            .then(data => {
                if (data.success === true) {
                    notyf.success("Product archived successfully");
                    fetchData();
                } else {
                    notyf.error("Something went wrong while archiving");
                    fetchData();
                }
            });
    };

    const activateToggle = () => {
        fetch(`h${process.env.REACT_APP_API_BASE_URL}/products/${productId}/activate`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })
            .then(res => res.json())
            .then(data => {
                if (data.success === true) {
                    notyf.success("Product activated successfully");
                    fetchData();
                } else {
                    notyf.error("Something went wrong while activating");
                    fetchData();
                }
            });
    };

    return (
        <>
            {isActive ? (
                <Button variant="danger" size="sm" onClick={archiveToggle}>Disable</Button>
            ) : (
                <Button variant="success" size="sm" onClick={activateToggle}>Activate</Button>
            )}
        </>
    );
}

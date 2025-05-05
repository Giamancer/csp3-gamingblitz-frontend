import { useState, useEffect } from 'react';
import { CardGroup } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import PreviewProduct from './PreviewProducts'; // Renamed component for product previews

export default function FeaturedProducts() {
    const [previews, setPreviews] = useState([]);

    useEffect(() => {
        fetch('http://localhost:4003/b3/products/active')
            .then(res => res.json())
            .then(data => {
                console.log(data);

                const numbers = [];
                const featured = [];

                const generateRandomNums = () => {
                    let randomNum = Math.floor(Math.random() * data.length);

                    if (!numbers.includes(randomNum)) {
                        numbers.push(randomNum);
                    } else {
                        generateRandomNums();
                    }
                };

                for (let i = 0; i < 5 && i < data.length; i++) {
                    generateRandomNums();
                    featured.push(
                        <PreviewProduct
                            data={data[numbers[i]]}
                            key={data[numbers[i]]._id}
                            breakPoint={2}
                        />
                    );
                }

                setPreviews(featured);
            })
            .catch(error => {
                console.error("Error fetching featured products:", error);
            });
    }, []);

    return (
        <>
            <h2 className="text-center">Featured Products</h2>
            <CardGroup className="justify-content-center">
                {previews}
            </CardGroup>
        </>
    );
}

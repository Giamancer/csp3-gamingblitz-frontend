import { useState, useEffect } from 'react';
import { Container, Row, Col, CardGroup } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import PreviewProduct from './PreviewProducts';
import productImageMap from './ProductImageMap';

export default function FeaturedProducts() {
    const [previews, setPreviews] = useState([]);

    useEffect(() => {
        fetch(`${process.env.REACT_APP_API_BASE_URL}/products/active`)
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
                            productImageMap={productImageMap} // ✅ Pass it here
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
        <Container className="my-5 py-5">
            <h2 className="text-center mb-5 display-4 fw-bold text-primary">Our Featured Products</h2>
            <Row className="justify-content-center">
                <Col xs={12} className="text-center">
                    <CardGroup className="d-flex flex-wrap justify-content-center gap-4">
                        {previews.length > 0 ? (
                            previews
                        ) : (
                            <p className="lead text-muted">No featured products to display at the moment.</p>
                        )}
                    </CardGroup>
                </Col>
            </Row>
            <div className="text-center mt-5">
                <Link to="/products" className="btn btn-outline-primary btn-lg shadow">
                    View All Products
                </Link>
            </div>
        </Container>
    );
}


// import { useState, useEffect } from 'react';
// import { CardGroup } from 'react-bootstrap';
// import { Link } from 'react-router-dom';
// import PreviewProduct from './PreviewProducts'; // Renamed component for product previews

// export default function FeaturedProducts() {
//     const [previews, setPreviews] = useState([]);

//     useEffect(() => {
//         fetch(`${process.env.REACT_APP_API_BASE_URL}/products/active`)
//             .then(res => res.json())
//             .then(data => {
//                 console.log(data);

//                 const numbers = [];
//                 const featured = [];

//                 const generateRandomNums = () => {
//                     let randomNum = Math.floor(Math.random() * data.length);

//                     if (!numbers.includes(randomNum)) {
//                         numbers.push(randomNum);
//                     } else {
//                         generateRandomNums();
//                     }
//                 };

//                 for (let i = 0; i < 5 && i < data.length; i++) {
//                     generateRandomNums();
//                     featured.push(
//                         <PreviewProduct
//                             data={data[numbers[i]]}
//                             key={data[numbers[i]]._id}
//                             breakPoint={2}
//                         />
//                     );
//                 }

//                 setPreviews(featured);
//             })
//             .catch(error => {
//                 console.error("Error fetching featured products:", error);
//             });
//     }, []);

//     return (
//         <>
//             <h2 className="text-center">Featured Products</h2>
//             <CardGroup className="justify-content-center">
//                 {previews}
//             </CardGroup>
//         </>
//     );
// }

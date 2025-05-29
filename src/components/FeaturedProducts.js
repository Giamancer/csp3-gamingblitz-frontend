import { useState, useEffect } from 'react';
// Import additional Bootstrap components for enhanced layout
import { Container, Row, Col, CardGroup } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import PreviewProduct from './PreviewProducts'; // Renamed component for product previews - PRESERVED

export default function FeaturedProducts() {
    const [previews, setPreviews] = useState([]);

    useEffect(() => {
        // Fetching logic and random selection - PRESERVED EXACTLY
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
                        // PreviewProduct component rendering - PRESERVED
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
    }, []); // Dependency array - PRESERVED

    return (
        <Container className="my-5 py-5"> {/* Added Container for spacing and centering */}
            <h2 className="text-center mb-5 display-4 fw-bold text-primary">Our Featured Products</h2> {/* Enhanced heading */}
            <Row className="justify-content-center"> {/* Use Row for horizontal centering and consistent spacing */}
                <Col xs={12} className="text-center"> {/* Use Col to ensure content is within the grid system */}
                    <CardGroup className="d-flex flex-wrap justify-content-center gap-4"> {/* Enhanced CardGroup for responsive flex display and spacing */}
                        {/* Render product previews - PRESERVED */}
                        {previews.length > 0 ? (
                            previews
                        ) : (
                            <p className="lead text-muted">No featured products to display at the moment.</p> // Message for no products
                        )}
                    </CardGroup>
                </Col>
            </Row>
            <div className="text-center mt-5"> {/* Call to action button */}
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

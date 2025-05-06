import { useState, useEffect, useContext } from 'react';
import ProductCard from '../components/ProductCard';
import AdminView from '../components/AdminView';
import UserView from '../components/UserView';
import UserContext from '../context/UserContext';

export default function Products() {
    const { user } = useContext(UserContext);
    const [products, setProducts] = useState([]);

    const fetchData = () => {
        const fetchUrl = user.isAdmin
            ? `${process.env.REACT_APP_API_BASE_URL}/products/all`
            : `${process.env.REACT_APP_API_BASE_URL}/products/active`;  // Ensure this endpoint is correct for active products

        fetch(fetchUrl, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })
            .then(res => res.json())
            .then(data => {
                console.log("Fetched products:", data); // Debug log to check the fetched data
                setProducts(data);
            })
            .catch(err => console.error("Error fetching products:", err));
    };

    useEffect(() => {
        fetchData();
    }, [user]);

    return user.isAdmin
        ? <AdminView productsData={products} fetchData={fetchData} />
        : <UserView productsData={products} />;
}

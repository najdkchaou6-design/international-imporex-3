import React, { useState, useEffect } from 'react';
import { Card, Button, Row, Col, Spinner } from 'react-bootstrap';
import axios from 'axios';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get('http://localhost/backend/api/products.php');
                setProducts(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return <Spinner animation="border" />;
    }

    return (
        <Row className="g-4">
            {products.map(product => (
                <Col key={product.id} md={4}>
                    <Card className="h-100 shadow-sm">
                        <Card.Img 
                            variant="top" 
                            src={product.image_url || 'https://placehold.co/300x200'} 
                            alt={product.name} 
                        />
                        <Card.Body>
                            <Card.Title>{product.name}</Card.Title>
                            <Card.Text>{product.description}</Card.Text>
                            <Card.Text className="text-success fw-bold">
                                ${product.price}
                            </Card.Text>
                            <Button variant="primary">Add to Cart</Button>
                        </Card.Body>
                    </Card>
                </Col>
            ))}
        </Row>
    );
};

export default ProductList;

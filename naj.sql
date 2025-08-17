CREATE DATABASE ecommerce;
USE ecommerce;

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, description, price) VALUES
('Produit 1', 'Description détaillée du premier produit', 19.99),
('Produit 2', 'Description détaillée du second produit', 29.99),
('Produit 3', 'Description détaillée du troisième produit', 39.99);
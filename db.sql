-- Database schema for Laundry REST API
-- PostgreSQL

CREATE TABLE customers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(30),
  email VARCHAR(100) UNIQUE
);

INSERT INTO customers (name, phone, email) VALUES
('Yosi', '08111111111', 'yosi@example.com'),
('Budi', '08222222222', 'budi@example.com');
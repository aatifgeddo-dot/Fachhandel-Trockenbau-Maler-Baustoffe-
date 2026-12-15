<img width="991" height="530" alt="IMG_0832" src="https://github.com/user-attachments/assets/717cac7c-9b20-4621-b916-5aeae3cd44be" />

ibrahim adam
	
06:51 (0 minutes ago)
	
	
to me
RENASS TROCKENBAU – BAUSTOFFE SHOP
MySQL Database – Datenbankverwaltung

Diese Datenbank verwaltet den Online-Baustoffhandel von RENASS TROCKENBAU.
1. Datenbank erstellen

CREATE DATABASE renass_shop
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE renass_shop;

2. Datenbanktabellen erstellen
Kategorien

CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT
);

Produkte

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) DEFAULT 0.00,
    unit VARCHAR(50),
    stock_quantity INT DEFAULT 0,
    image VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

Kunden

CREATE TABLE customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(30),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

Bestellungen

CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending',
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);

Bestelldetails

CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

Warenkorb

CREATE TABLE cart_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT DEFAULT 1,
    FOREIGN KEY (customer_id) REFERENCES customers(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

Administrator

CREATE TABLE admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    email VARCHAR(150),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

Materialberechnung

CREATE TABLE material_calculations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT,
    room_length DECIMAL(10,2),
    room_width DECIMAL(10,2),
    area DECIMAL(10,2),
    material_type VARCHAR(150),
    estimated_cost DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);

3. Produktkategorien hinzufügen

INSERT INTO categories (name, description) VALUES
('Gipskartonplatten', 'Gipskartonplatten für Innenausbau'),
('Deckenprofile', 'Profile für abgehängte Decken'),
('Trockenbauschrauben', 'Schrauben für Trockenbau'),
('Dämmmaterial', 'Wärme- und Schalldämmung'),
('Spachtelmasse', 'Spachtelmaterial für Wände'),
('Farben', 'Farben und Malerzubehör'),
('Metallprofile', 'Metallständer und Unterkonstruktionen'),
('Werkzeuge', 'Werkzeuge für Trockenbau');

4. Beispielprodukte hinzufügen

INSERT INTO products
(category_id, name, description, price, unit, stock_quantity)
VALUES
(1, 'Gipskartonplatte 12,5 mm', 'Standardplatte', 0.00, 'Stück', 100),
(2, 'Deckenprofil CD 60', 'Metallprofil', 0.00, 'Stück', 150),
(3, 'Trockenbauschrauben', 'Schrauben für Gipskarton', 0.00, 'Karton', 200),
(4, 'Mineralwolle Dämmung', 'Wärme- und Schalldämmung', 0.00, 'Paket', 50),
(5, 'Spachtelmasse', 'Material zum Verspachteln', 0.00, 'Sack', 80),
(6, 'Wandfarbe Weiß', 'Innenfarbe', 0.00, 'Eimer', 60),
(7, 'UW Metallprofil', 'Profil für Trennwände', 0.00, 'Stück', 100),
(8, 'Trockenbau Werkzeugset', 'Werkzeuge für Innenausbau', 0.00, 'Set', 20);

5. Alle Produkte anzeigen

SELECT
    products.id,
    products.name,
    categories.name AS category,
    products.description,
    products.price,
    products.unit,
    products.stock_quantity
FROM products
LEFT JOIN categories
ON products.category_id = categories.id;

6. Datenbankfunktionen
Funktion	Tabelle
Produktkategorien	categories
Produktverwaltung	products
Kundenverwaltung	customers
Bestellungen	orders
Rechnungsdetails	order_items
Warenkorb	cart_items
Administrator	admins
Materialberechnung	material_calculations
7. Projektfunktionen

    Produktverwaltung
    Lagerverwaltung
    Kundenverwaltung
    Warenkorb und Bestellungen
    Preisverwaltung
    Materialberechnung
    Flächenberechnung in m²
    Berechnung der Materialkosten
    Administrator-Dashboard

8. Technologien

    HTML5
    CSS3
    JavaScript
    MySQL 8.0
    PHP oder Node.js (Backend)

9. Sicherheit und Hinweise

    Produktpreise müssen durch den Administrator festgelegt werden.
    Die Datenbank benötigt eine Backend-Verbindung.
    Passwörter müssen sicher verschlüsselt gespeichert werden.
    Datenbankzugangsdaten dürfen nicht öffentlich auf GitHub veröffentlicht werden.

RENASS TROCKENBAU – BAUSTOFFE SHOP

Baustoffe | Trockenbau | Innenausbau
ibrahim adam
	
06:51 (0 minutes ago)
	
	
to me
RENASS TROCKENBAU – BAUSTOFFE SHOP
MySQL Database – Datenbankverwaltung

Diese Datenbank verwaltet den Online-Baustoffhandel von RENASS TROCKENBAU.
1. Datenbank erstellen

CREATE DATABASE renass_shop
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE renass_shop;

2. Datenbanktabellen erstellen
Kategorien

CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT
);

Produkte

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) DEFAULT 0.00,
    unit VARCHAR(50),
    stock_quantity INT DEFAULT 0,
    image VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

Kunden

CREATE TABLE customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(30),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

Bestellungen

CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending',
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);

Bestelldetails

CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

Warenkorb

CREATE TABLE cart_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT DEFAULT 1,
    FOREIGN KEY (customer_id) REFERENCES customers(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

Administrator

CREATE TABLE admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    email VARCHAR(150),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

Materialberechnung

CREATE TABLE material_calculations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT,
    room_length DECIMAL(10,2),
    room_width DECIMAL(10,2),
    area DECIMAL(10,2),
    material_type VARCHAR(150),
    estimated_cost DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);

3. Produktkategorien hinzufügen

INSERT INTO categories (name, description) VALUES
('Gipskartonplatten', 'Gipskartonplatten für Innenausbau'),
('Deckenprofile', 'Profile für abgehängte Decken'),
('Trockenbauschrauben', 'Schrauben für Trockenbau'),
('Dämmmaterial', 'Wärme- und Schalldämmung'),
('Spachtelmasse', 'Spachtelmaterial für Wände'),
('Farben', 'Farben und Malerzubehör'),
('Metallprofile', 'Metallständer und Unterkonstruktionen'),
('Werkzeuge', 'Werkzeuge für Trockenbau');

4. Beispielprodukte hinzufügen

INSERT INTO products
(category_id, name, description, price, unit, stock_quantity)
VALUES
(1, 'Gipskartonplatte 12,5 mm', 'Standardplatte', 0.00, 'Stück', 100),
(2, 'Deckenprofil CD 60', 'Metallprofil', 0.00, 'Stück', 150),
(3, 'Trockenbauschrauben', 'Schrauben für Gipskarton', 0.00, 'Karton', 200),
(4, 'Mineralwolle Dämmung', 'Wärme- und Schalldämmung', 0.00, 'Paket', 50),
(5, 'Spachtelmasse', 'Material zum Verspachteln', 0.00, 'Sack', 80),
(6, 'Wandfarbe Weiß', 'Innenfarbe', 0.00, 'Eimer', 60),
(7, 'UW Metallprofil', 'Profil für Trennwände', 0.00, 'Stück', 100),
(8, 'Trockenbau Werkzeugset', 'Werkzeuge für Innenausbau', 0.00, 'Set', 20);

5. Alle Produkte anzeigen

SELECT
    products.id,
    products.name,
    categories.name AS category,
    products.description,
    products.price,
    products.unit,
    products.stock_quantity
FROM products
LEFT JOIN categories
ON products.category_id = categories.id;

6. Datenbankfunktionen
Funktion	Tabelle
Produktkategorien	categories
Produktverwaltung	products
Kundenverwaltung	customers
Bestellungen	orders
Rechnungsdetails	order_items
Warenkorb	cart_items
Administrator	admins
Materialberechnung	material_calculations
7. Projektfunktionen

    Produktverwaltung
    Lagerverwaltung
    Kundenverwaltung
    Warenkorb und Bestellungen
    Preisverwaltung
    Materialberechnung
    Flächenberechnung in m²
    Berechnung der Materialkosten
    Administrator-Dashboard

8. Technologien

    HTML5
    CSS3
    JavaScript
    MySQL 8.0
    PHP oder Node.js (Backend)

9. Sicherheit und Hinweise

    Produktpreise müssen durch den Administrator festgelegt werden.
    Die Datenbank benötigt eine Backend-Verbindung.
    Passwörter müssen sicher verschlüsselt gespeichert werden.
    Datenbankzugangsdaten dürfen nicht öffentlich auf GitHub veröffentlicht werden.

RENASS TROCKENBAU – BAUSTOFFE SHOP

Baustoffe | Trockenbau | Innenausbau





 

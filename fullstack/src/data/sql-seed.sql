-- The sample shop database used by every SQL box in the playbook (a made-up shop; names are fictional).
-- Each run starts from a fresh copy of these tables, so you can INSERT, UPDATE or DELETE freely.

CREATE TABLE customers (
  id      INTEGER PRIMARY KEY,
  name    TEXT NOT NULL,
  city    TEXT NOT NULL,
  email   TEXT UNIQUE,
  joined  TEXT NOT NULL            -- date as 'YYYY-MM-DD'
);
INSERT INTO customers VALUES
 (1, 'Asha Verma',    'Pune',      'asha@example.com',   '2025-01-10'),
 (2, 'Rahul Mehta',   'Mumbai',    'rahul@example.com',  '2025-02-03'),
 (3, 'Sana Khan',     'Delhi',     'sana@example.com',   '2025-02-20'),
 (4, 'Vikram Rao',    'Bengaluru', 'vikram@example.com', '2025-03-15'),
 (5, 'Meera Iyer',    'Chennai',   'meera@example.com',  '2025-04-01'),
 (6, 'Arjun Singh',   'Pune',      'arjun@example.com',  '2025-05-12'),
 (7, 'Neha Joshi',    'Mumbai',    NULL,                 '2025-06-30'),
 (8, 'Kabir Das',     'Kolkata',   'kabir@example.com',  '2025-07-07');

CREATE TABLE categories (
  id    INTEGER PRIMARY KEY,
  name  TEXT NOT NULL UNIQUE
);
INSERT INTO categories VALUES (1, 'Books'), (2, 'Electronics'), (3, 'Stationery'), (4, 'Clothing');

CREATE TABLE products (
  id           INTEGER PRIMARY KEY,
  name         TEXT NOT NULL,
  category_id  INTEGER REFERENCES categories(id),
  price        INTEGER NOT NULL,       -- in rupees
  stock        INTEGER NOT NULL DEFAULT 0
);
INSERT INTO products VALUES
 (1, 'Java Basics (book)',      1,  450, 20),
 (2, 'SQL Made Simple (book)',  1,  399, 15),
 (3, 'Wireless Mouse',          2,  699, 40),
 (4, 'USB-C Charger',           2, 1299, 25),
 (5, 'Headphones',              2, 1999, 10),
 (6, 'Notebook (pack of 5)',    3,  250, 100),
 (7, 'Gel Pens (pack of 10)',   3,  120, 200),
 (8, 'Cotton T-shirt',          4,  549, 30),
 (9, 'Hoodie',                  4, 1199, 12),
 (10, 'Graph Paper',            3,   80, 0);

CREATE TABLE orders (
  id           INTEGER PRIMARY KEY,
  customer_id  INTEGER NOT NULL REFERENCES customers(id),
  order_date   TEXT NOT NULL,
  status       TEXT NOT NULL CHECK (status IN ('placed', 'shipped', 'delivered', 'cancelled'))
);
INSERT INTO orders VALUES
 (101, 1, '2025-08-01', 'delivered'),
 (102, 2, '2025-08-02', 'delivered'),
 (103, 1, '2025-08-05', 'shipped'),
 (104, 3, '2025-08-07', 'cancelled'),
 (105, 4, '2025-08-10', 'delivered'),
 (106, 2, '2025-08-11', 'placed'),
 (107, 5, '2025-08-15', 'delivered'),
 (108, 1, '2025-08-20', 'placed'),
 (109, 6, '2025-08-21', 'shipped'),
 (110, 4, '2025-08-25', 'delivered');

CREATE TABLE order_items (
  order_id    INTEGER NOT NULL REFERENCES orders(id),
  product_id  INTEGER NOT NULL REFERENCES products(id),
  quantity    INTEGER NOT NULL CHECK (quantity > 0),
  unit_price  INTEGER NOT NULL,         -- the price paid, in rupees
  PRIMARY KEY (order_id, product_id)
);
INSERT INTO order_items VALUES
 (101, 1, 1,  450), (101, 6, 2,  250),
 (102, 3, 1,  699), (102, 7, 3,  120),
 (103, 5, 1, 1999),
 (104, 4, 1, 1299),
 (105, 2, 2,  399), (105, 8, 1,  549),
 (106, 9, 1, 1199),
 (107, 1, 1,  450), (107, 2, 1,  399), (107, 6, 1, 250),
 (108, 3, 2,  699),
 (109, 7, 5,  120), (109, 8, 2,  549),
 (110, 4, 1, 1299), (110, 5, 1, 1999);

CREATE TABLE employees (
  id          INTEGER PRIMARY KEY,
  name        TEXT NOT NULL,
  role        TEXT NOT NULL,
  manager_id  INTEGER REFERENCES employees(id),   -- NULL for the person at the top
  salary      INTEGER NOT NULL                    -- per month, in rupees
);
INSERT INTO employees VALUES
 (1, 'Priya Nair',    'Head of Engineering', NULL, 250000),
 (2, 'Rohan Gupta',   'Backend Lead',        1,    180000),
 (3, 'Isha Kapoor',   'Frontend Lead',       1,    175000),
 (4, 'Dev Malhotra',  'Backend Developer',   2,     90000),
 (5, 'Tara Sen',      'Backend Developer',   2,     85000),
 (6, 'Kunal Shah',    'Frontend Developer',  3,     80000),
 (7, 'Lata Pillai',   'QA Engineer',         2,     70000);

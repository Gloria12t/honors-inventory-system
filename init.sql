DROP TABLE IF EXISTS equipment;
DROP TABLE IF EXISTS locations;
--locations table
CREATE TABLE locations (
    id SERIAL PRIMARY KEY,
    room_name VARCHAR(100) NOT NULL UNIQUE,
    building_type VARCHAR(50) NOT NULL CHECK (building_type IN ('Classroom', 'Office', 'Warehouse'))
);

-- Equipment table
CREATE TABLE equipment (
    id SERIAL PRIMARY KEY,
    model VARCHAR(100) NOT NULL,
    equipment_type VARCHAR(50) NOT NULL,
    location_id INTEGER NOT NULL,
    FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE RESTRICT
);

-- Insert locations
INSERT INTO locations (room_name, building_type) VALUES
('HON 3017', 'Classroom'),
('HON 4015B', 'Office'),
('HON Warehouse', 'Warehouse'),
('HON 2020', 'Classroom'),
('HON 5001', 'Office');

-- Insert equipment
INSERT INTO equipment (model, equipment_type, location_id) VALUES
-- Equipment in Classroom HON 3017 (id: 1)
('HP LaserJet', 'printer', 1),

-- Equipment in Office HON 4015B (id: 2)
('Dell Elite8', 'laptop', 2),

-- Equipment in Warehouse (id: 3)
('Dell Monitor 24"', 'monitor', 3),
('Dell Monitor 27"', 'monitor', 3),
('Dell Monitor 24"', 'monitor', 3),
('Logitech MX Master', 'mouse', 2),
('HP Monitor', 'monitor', 1),
('Mechanical Keyboard', 'keyboard', 2),
('Canon Printer', 'printer', 4),
('MacBook Pro', 'laptop', 5),
('Wireless Mouse', 'mouse', 3);
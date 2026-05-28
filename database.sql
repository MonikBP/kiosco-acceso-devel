CREATE DATABASE kiosco_acceso_devel;

\c kiosco_acceso_devel;

CREATE TABLE members (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    access_code VARCHAR(50) UNIQUE NOT NULL,
    status VARCHAR(20) NOT NULL CHECK (status IN ('activo', 'inactivo'))
);

CREATE TABLE access_logs (
    id SERIAL PRIMARY KEY,
    member_id INTEGER REFERENCES members(id),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    result VARCHAR(20) NOT NULL CHECK (result IN ('concedido', 'denegado'))
);

INSERT INTO members (name, access_code, status)
VALUES
('Ana Martínez', '1234', 'activo'),
('Santiago Cortés', '5678', 'inactivo'),
('Elena Rodríguez', '9876', 'activo');
-- Estructura de Base de Datos para GastroGest
-- Motor: PostgreSQL

-- 1. Tabla de Usuarios (Roles: Admin, Mesero, Cocina)
CREATE TABLE usuarios (
    id_usuario SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    rol VARCHAR(20) CHECK (rol IN ('admin', 'mesero', 'cocina')),
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

-- 2. Tabla de Categorías de Menú
CREATE TABLE categorias (
    id_categoria SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL
);

-- 3. Tabla de Productos (Platos/Bebidas)
CREATE TABLE productos (
    id_producto SERIAL PRIMARY KEY,
    id_categoria INT REFERENCES categorias(id_categoria),
    nombre VARCHAR(100) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    disponible BOOLEAN DEFAULT TRUE
);

-- 4. Tabla de Pedidos (Cabecera)
CREATE TABLE pedidos (
    id_pedido SERIAL PRIMARY KEY,
    id_usuario INT REFERENCES usuarios(id_usuario), -- Mesero que tomó el pedido
    mesa INT NOT NULL,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    estado VARCHAR(20) DEFAULT 'Pendiente', -- Pendiente, Preparando, Listo, Entregado
    total DECIMAL(10,2)
);

-- 5. Detalle del Pedido (Productos por pedido)
CREATE TABLE detalle_pedidos (
    id_detalle SERIAL PRIMARY KEY,
    id_pedido INT REFERENCES pedidos(id_pedido) ON DELETE CASCADE,
    id_producto INT REFERENCES productos(id_producto),
    cantidad INT NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL
);

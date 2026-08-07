-- =====================================================
-- PROYECTO : OSCRIP
-- ARCHIVO  : 07_productos.sql
-- MÓDULO   : Productos (Servicios)
-- MOTOR    : PostgreSQL 18
-- DESCRIPCIÓN:
-- Almacena los servicios publicados por cada tienda.
-- =====================================================

CREATE TABLE productos (

    id_producto SERIAL,

    id_tienda INTEGER NOT NULL,

    id_categoria INTEGER NOT NULL,

    nombre VARCHAR(150) NOT NULL,

    descripcion TEXT,

    precio NUMERIC(12,2) NOT NULL,

    imagen VARCHAR(255),

    stock INTEGER NOT NULL DEFAULT 0,

    estado BOOLEAN NOT NULL DEFAULT TRUE,

    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_productos
        PRIMARY KEY (id_producto),

    CONSTRAINT fk_productos_tienda
        FOREIGN KEY (id_tienda)
        REFERENCES tiendas(id_tienda)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_productos_categoria
        FOREIGN KEY (id_categoria)
        REFERENCES categorias(id_categoria)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT chk_precio
        CHECK (precio >= 0),

    CONSTRAINT chk_stock
        CHECK (stock >= 0)

);

-- =====================================================
-- ÍNDICES
-- =====================================================

CREATE INDEX idx_productos_tienda
ON productos(id_tienda);

CREATE INDEX idx_productos_categoria
ON productos(id_categoria);

CREATE INDEX idx_productos_nombre
ON productos(nombre);

-- =====================================================
-- CONSULTA DE VERIFICACIÓN
-- =====================================================

SELECT *
FROM productos;
-- =====================================================
-- PROYECTO : OSCRIP
-- ARCHIVO  : 11_categorias_productos.sql
-- MÓDULO   : Relación Categorías - Productos
-- MOTOR    : PostgreSQL 18
-- DESCRIPCIÓN:
-- Relaciona productos con categorías, permitiendo que
-- un producto pertenezca a una o varias categorías.
-- =====================================================

CREATE TABLE categorias_productos (

    id_categoria_producto SERIAL,

    id_categoria INTEGER NOT NULL,

    id_producto INTEGER NOT NULL,

    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_categorias_productos
        PRIMARY KEY (id_categoria_producto),

    CONSTRAINT fk_cp_categoria
        FOREIGN KEY (id_categoria)
        REFERENCES categorias(id_categoria)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_cp_producto
        FOREIGN KEY (id_producto)
        REFERENCES productos(id_producto)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT uq_categoria_producto
        UNIQUE (id_categoria, id_producto)

);

-- =====================================================
-- ÍNDICES
-- =====================================================

CREATE INDEX idx_cp_categoria
ON categorias_productos(id_categoria);

CREATE INDEX idx_cp_producto
ON categorias_productos(id_producto);

-- =====================================================
-- CONSULTA DE VERIFICACIÓN
-- =====================================================

SELECT *
FROM categorias_productos;
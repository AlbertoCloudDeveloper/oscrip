-- =====================================================
-- PROYECTO : OSCRIP
-- ARCHIVO  : 09_detalle_pedido.sql
-- MÓDULO   : Detalle de Pedidos
-- MOTOR    : PostgreSQL 18
-- DESCRIPCIÓN:
-- Almacena los servicios incluidos en cada pedido.
-- =====================================================

CREATE TABLE detalle_pedido (

    id_detalle SERIAL,

    id_pedido INTEGER NOT NULL,

    id_producto INTEGER NOT NULL,

    cantidad INTEGER NOT NULL DEFAULT 1,

    precio_unitario NUMERIC(12,2) NOT NULL,

    subtotal NUMERIC(12,2) NOT NULL,

    CONSTRAINT pk_detalle_pedido
        PRIMARY KEY (id_detalle),

    CONSTRAINT fk_detalle_pedido_pedido
        FOREIGN KEY (id_pedido)
        REFERENCES pedidos(id_pedido)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_detalle_pedido_producto
        FOREIGN KEY (id_producto)
        REFERENCES productos(id_producto)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT chk_cantidad
        CHECK (cantidad > 0),

    CONSTRAINT chk_precio_unitario
        CHECK (precio_unitario >= 0),

    CONSTRAINT chk_subtotal
        CHECK (subtotal >= 0)

);

-- =====================================================
-- ÍNDICES
-- =====================================================

CREATE INDEX idx_detalle_pedido_pedido
ON detalle_pedido(id_pedido);

CREATE INDEX idx_detalle_pedido_producto
ON detalle_pedido(id_producto);

-- =====================================================
-- CONSULTA DE VERIFICACIÓN
-- =====================================================

SELECT *
FROM detalle_pedido;
-- =====================================================
-- PROYECTO : OSCRIP
-- ARCHIVO  : 08_pedidos.sql
-- MÓDULO   : Pedidos
-- MOTOR    : PostgreSQL 18
-- DESCRIPCIÓN:
-- Almacena los pedidos realizados por los clientes
-- sobre los servicios publicados en las tiendas.
-- =====================================================

CREATE TABLE pedidos (

    id_pedido SERIAL,

    id_tienda INTEGER NOT NULL,

    nombre_cliente VARCHAR(150) NOT NULL,

    correo_cliente VARCHAR(150) NOT NULL,

    telefono_cliente VARCHAR(20),

    fecha_pedido TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    total NUMERIC(12,2) NOT NULL DEFAULT 0,

    estado VARCHAR(30) NOT NULL DEFAULT 'Pendiente',

    observaciones TEXT,

    CONSTRAINT pk_pedidos
        PRIMARY KEY (id_pedido),

    CONSTRAINT fk_pedidos_tienda
        FOREIGN KEY (id_tienda)
        REFERENCES tiendas(id_tienda)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT chk_total
        CHECK (total >= 0),

    CONSTRAINT chk_estado
        CHECK (
            estado IN (
                'Pendiente',
                'Confirmado',
                'En proceso',
                'Finalizado',
                'Cancelado'
            )
        )

);

-- =====================================================
-- ÍNDICES
-- =====================================================

CREATE INDEX idx_pedidos_tienda
ON pedidos(id_tienda);

CREATE INDEX idx_pedidos_estado
ON pedidos(estado);

CREATE INDEX idx_pedidos_fecha
ON pedidos(fecha_pedido);

-- =====================================================
-- CONSULTA DE VERIFICACIÓN
-- =====================================================

SELECT *
FROM pedidos;
-- =====================================================
-- PROYECTO : OSCRIP
-- ARCHIVO  : 10_descargas.sql
-- MÓDULO   : Descargas
-- MOTOR    : PostgreSQL 18
-- DESCRIPCIÓN:
-- Registra las descargas o accesos a los productos
-- digitales adquiridos por los clientes.
-- =====================================================

CREATE TABLE descargas (

    id_descarga SERIAL,

    id_detalle INTEGER NOT NULL,

    fecha_descarga TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    direccion_ip VARCHAR(45),

    dispositivo VARCHAR(150),

    estado BOOLEAN NOT NULL DEFAULT TRUE,

    CONSTRAINT pk_descargas
        PRIMARY KEY (id_descarga),

    CONSTRAINT fk_descargas_detalle
        FOREIGN KEY (id_detalle)
        REFERENCES detalle_pedido(id_detalle)
        ON UPDATE CASCADE
        ON DELETE CASCADE

);

-- =====================================================
-- ÍNDICES
-- =====================================================

CREATE INDEX idx_descargas_detalle
ON descargas(id_detalle);

CREATE INDEX idx_descargas_fecha
ON descargas(fecha_descarga);

-- =====================================================
-- CONSULTA DE VERIFICACIÓN
-- =====================================================

SELECT *
FROM descargas;
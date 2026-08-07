-- =====================================================
-- PROYECTO : OSCRIP
-- ARCHIVO  : 05_tienda_plantilla.sql
-- MÓDULO   : Relación Tiendas - Plantillas
-- MOTOR    : PostgreSQL 18
-- DESCRIPCIÓN:
-- Relaciona las tiendas con la plantilla seleccionada.
-- =====================================================

CREATE TABLE tienda_plantilla (

    id_tienda_plantilla SERIAL,

    id_tienda INTEGER NOT NULL,

    id_plantilla INTEGER NOT NULL,

    fecha_asignacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_tienda_plantilla
        PRIMARY KEY (id_tienda_plantilla),

    CONSTRAINT fk_tp_tienda
        FOREIGN KEY (id_tienda)
        REFERENCES tiendas(id_tienda)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_tp_plantilla
        FOREIGN KEY (id_plantilla)
        REFERENCES plantillas(id_plantilla)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT uq_tienda_plantilla
        UNIQUE (id_tienda)

);

-- =====================================================
-- ÍNDICES
-- =====================================================

CREATE INDEX idx_tp_tienda
ON tienda_plantilla(id_tienda);

CREATE INDEX idx_tp_plantilla
ON tienda_plantilla(id_plantilla);

-- =====================================================
-- CONSULTA DE VERIFICACIÓN
-- =====================================================

SELECT *
FROM tienda_plantilla;
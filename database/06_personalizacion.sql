-- =====================================================
-- PROYECTO : OSCRIP
-- ARCHIVO  : 06_personalizacion.sql
-- MÓDULO   : Personalización
-- MOTOR    : PostgreSQL 18
-- DESCRIPCIÓN:
-- Almacena la configuración visual de cada tienda.
-- =====================================================

CREATE TABLE personalizacion (

    id_personalizacion SERIAL,

    id_tienda INTEGER NOT NULL,

    color_primario VARCHAR(20) NOT NULL,

    color_secundario VARCHAR(20) NOT NULL,

    tipografia VARCHAR(100),

    logo VARCHAR(255),

    banner VARCHAR(255),

    favicon VARCHAR(255),

    estado BOOLEAN NOT NULL DEFAULT TRUE,

    fecha_actualizacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_personalizacion
        PRIMARY KEY (id_personalizacion),

    CONSTRAINT fk_personalizacion_tienda
        FOREIGN KEY (id_tienda)
        REFERENCES tiendas(id_tienda)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT uq_personalizacion_tienda
        UNIQUE (id_tienda)

);

-- =====================================================
-- ÍNDICES
-- =====================================================

CREATE INDEX idx_personalizacion_tienda
ON personalizacion(id_tienda);

-- =====================================================
-- CONSULTA DE VERIFICACIÓN
-- =====================================================

SELECT *
FROM personalizacion;
-- =====================================================
-- PROYECTO: OSCRIP
-- Archivo: 02_tiendas.sql
-- Descripción: Creación de la tabla tiendas
-- Motor: PostgreSQL 18
-- =====================================================

CREATE TABLE tiendas (

    id_tienda SERIAL,

    id_usuario INTEGER NOT NULL,

    nombre VARCHAR(120) NOT NULL,

    descripcion TEXT,

    logo VARCHAR(255),

    banner VARCHAR(255),

    estado BOOLEAN NOT NULL DEFAULT TRUE,

    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_tiendas
        PRIMARY KEY (id_tienda),

    CONSTRAINT fk_tiendas_usuarios
        FOREIGN KEY (id_usuario)
        REFERENCES usuarios(id_usuario)
        ON UPDATE CASCADE
        ON DELETE CASCADE

);

-- =====================================================
-- Índices
-- =====================================================

CREATE INDEX idx_tiendas_usuario
ON tiendas(id_usuario);

CREATE INDEX idx_tiendas_nombre
ON tiendas(nombre);
-- =====================================================
-- PROYECTO: OSCRIP
-- Archivo: 01_usuarios.sql
-- Descripción: Creación de la tabla usuarios
-- Motor: PostgreSQL 18
-- =====================================================

CREATE TABLE usuarios (

    id_usuario SERIAL,

    nombres VARCHAR(100) NOT NULL,

    apellidos VARCHAR(100) NOT NULL,

    correo VARCHAR(150) NOT NULL,

    password VARCHAR(255) NOT NULL,

    telefono VARCHAR(20),

    fecha_registro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    estado BOOLEAN NOT NULL DEFAULT TRUE,

    CONSTRAINT pk_usuarios
        PRIMARY KEY (id_usuario),

    CONSTRAINT uq_usuarios_correo
        UNIQUE (correo)

);

-- =====================================================
-- Índices
-- =====================================================

CREATE INDEX idx_usuarios_correo
ON usuarios(correo);
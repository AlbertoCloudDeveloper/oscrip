-- =====================================================
-- PROYECTO : OSCRIP
-- ARCHIVO  : 03_plantillas.sql
-- MÓDULO   : Plantillas
-- MOTOR    : PostgreSQL 18
-- DESCRIPCIÓN:
-- Almacena las plantillas disponibles para que los
-- usuarios puedan crear su tienda virtual.
-- =====================================================

CREATE TABLE plantillas (

    id_plantilla SERIAL,

    nombre VARCHAR(100) NOT NULL,

    descripcion TEXT,

    imagen_preview VARCHAR(255),

    estado BOOLEAN NOT NULL DEFAULT TRUE,

    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_plantillas
        PRIMARY KEY (id_plantilla),

    CONSTRAINT uq_plantillas_nombre
        UNIQUE (nombre)

);

-- =====================================================
-- ÍNDICES
-- =====================================================

CREATE INDEX idx_plantillas_nombre
ON plantillas(nombre);

-- =====================================================
-- DATOS INICIALES
-- =====================================================

INSERT INTO plantillas
(
    nombre,
    descripcion,
    imagen_preview
)
VALUES

(
    'Minimal',
    'Diseño limpio y moderno para pequeñas empresas.',
    '/templates/minimal.png'
),

(
    'Profesional',
    'Diseño corporativo orientado a empresas y consultores.',
    '/templates/profesional.png'
),

(
    'Creativa',
    'Diseño moderno para marcas personales y emprendimientos.',
    '/templates/creativa.png'
);

-- =====================================================
-- CONSULTA DE VERIFICACIÓN
-- =====================================================

SELECT *
FROM plantillas;
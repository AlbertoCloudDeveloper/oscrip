-- =====================================================
-- PROYECTO : OSCRIP
-- ARCHIVO  : 04_categorias.sql
-- MÓDULO   : Categorías
-- MOTOR    : PostgreSQL 18
-- DESCRIPCIÓN:
-- Almacena las categorías de los servicios ofrecidos
-- por las tiendas de OSCRIP.
-- =====================================================

CREATE TABLE categorias (

    id_categoria SERIAL,

    nombre VARCHAR(100) NOT NULL,

    descripcion TEXT,

    estado BOOLEAN NOT NULL DEFAULT TRUE,

    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_categorias
        PRIMARY KEY (id_categoria),

    CONSTRAINT uq_categorias_nombre
        UNIQUE (nombre)

);

-- =====================================================
-- ÍNDICES
-- =====================================================

CREATE INDEX idx_categorias_nombre
ON categorias(nombre);

-- =====================================================
-- DATOS INICIALES
-- =====================================================

INSERT INTO categorias
(
    nombre,
    descripcion
)
VALUES

(
    'Diseño Gráfico',
    'Servicios relacionados con diseño gráfico.'
),

(
    'Desarrollo Web',
    'Servicios de creación y mantenimiento de sitios web.'
),

(
    'Marketing Digital',
    'Servicios de publicidad y posicionamiento digital.'
),

(
    'Consultoría',
    'Servicios de asesoría profesional.'
),

(
    'Capacitación',
    'Cursos, talleres y formación.'
);

-- =====================================================
-- CONSULTA DE VERIFICACIÓN
-- =====================================================

SELECT *
FROM categorias;
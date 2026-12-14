
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const templates = [
  {
    id: "minimal",
    name: "Minimal",
    description: "Diseño moderno, sencillo y elegante para tu tienda.",
    image: "/images/templates/minimal1.webp",
    width: 536,
    height: 886,
  },
  {
    id: "profesional",
    name: "Profesional",
    description: "Una presentación organizada para destacar tu negocio.",
    image: "/images/templates/profesional2.webp",
    width: 546,
    height: 886,
  },
  {
    id: "creativa",
    name: "Creativa",
    description: "Un diseño atractivo para expresar la identidad de tu marca.",
    image: "/images/templates/creativa3.webp",
    width: 538,
    height: 886,
  },
];

export default function CreateStore() {
  const [preview, setPreview] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const selectedTemplate = templates.find(
    (item) => item.id === preview
  );

  return (
    <main className="min-h-screen bg-[#F3F4F6]">

      {/* NAVBAR */}
      <header className="relative z-40 bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white shadow-md">

        <nav className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex items-center justify-between">

          <Link
            href="/"
            className="text-2xl font-bold tracking-wide"
          >
            OSCRIP
          </Link>

          {/* MENÚ ESCRITORIO */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium">

            <Link href="/" className="hover:text-purple-200 transition">
              Inicio
            </Link>

            <Link href="/#servicios" className="hover:text-purple-200 transition">
              Servicios
            </Link>

            <Link href="/#cursos" className="hover:text-purple-200 transition">
              Cursos
            </Link>

            <Link href="/#software" className="hover:text-purple-200 transition">
              Software
            </Link>

            <Link href="/#plantillas" className="hover:text-purple-200 transition">
              Plantillas
            </Link>

            <Link href="/#about" className="hover:text-purple-200 transition">
              About us
            </Link>

            <Link
              href="/login"
              className="bg-white text-[#5635C9] px-5 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Login
            </Link>

          </div>

          {/* BOTÓN MENÚ MÓVIL */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex flex-col justify-center gap-1.5 p-2"
            aria-label="Abrir menú de navegación"
            aria-expanded={menuOpen}
          >
            <span className="w-6 h-0.5 bg-white rounded-full" />
            <span className="w-6 h-0.5 bg-white rounded-full" />
            <span className="w-6 h-0.5 bg-white rounded-full" />
          </button>

        </nav>

        {/* MENÚ DESPLEGABLE MÓVIL */}
        {menuOpen && (
          <div className="lg:hidden bg-[#5635C9] px-6 py-5 flex flex-col gap-4 text-sm font-medium shadow-lg">

            {[
              ["Inicio", "/"],
              ["Servicios", "/#servicios"],
              ["Cursos", "/#cursos"],
              ["Software", "/#software"],
              ["Plantillas", "/#plantillas"],
              ["About us", "/#about"],
              ["Login", "/login"],
            ].map(([label, href]) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="hover:text-purple-200 transition"
              >
                {label}
              </Link>
            ))}

          </div>
        )}

      </header>

      {/* PRESENTACIÓN */}
      <section className="bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white px-5 py-12 md:py-16 text-center">

        <h1 className="text-3xl sm:text-4xl font-bold mb-4">
          Crea tu tienda con OSCRIP
        </h1>

        <p className="text-white/90 max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
          Selecciona una plantilla y personaliza tu tienda
          con el diseño que mejor represente tu negocio.
        </p>

      </section>

      {/* PLANTILLAS */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10 md:py-14">

        <div className="text-center mb-10">

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Elige tu plantilla
          </h2>

          <p className="text-gray-500 mt-3 text-sm md:text-base">
            Dispones de tres diseños para comenzar a construir tu tienda.
          </p>

        </div>

        {/* GRID RESPONSIVE */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">

          {templates.map((template) => (

            <article
              key={template.id}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 border border-gray-100 flex flex-col"
            >

              {/* IMAGEN DE VISTA PREVIA */}
              <button
                type="button"
                onClick={() => setPreview(template.id)}
                className="relative w-full aspect-[3/4] bg-gray-100 overflow-hidden cursor-zoom-in"
                aria-label={`Ampliar plantilla ${template.name}`}
              >

                <Image
                  src={template.image}
                  alt={`Vista previa de plantilla ${template.name}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top hover:scale-[1.03] transition-transform duration-500"
                />

                <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-3 py-2 rounded-lg">
                  Ampliar imagen
                </span>

              </button>

              {/* INFORMACIÓN */}
              <div className="p-5 md:p-6 flex flex-col flex-1">

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {template.name}
                </h3>

                <p className="text-gray-500 text-sm mb-6 flex-1">
                  {template.description}
                </p>

                <Link
                  href={`/customize-store?template=${template.id}`}
                  className="block text-center bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white font-semibold py-3 px-4 rounded-lg hover:opacity-90 transition"
                >
                  Seleccionar plantilla
                </Link>

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* VISUALIZACIÓN AMPLIADA */}
      {selectedTemplate && (

        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setPreview(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada de ${selectedTemplate.name}`}
        >

          <div
            className="relative flex items-center justify-center w-full h-full"
            onClick={(event) => event.stopPropagation()}
          >

            {/* BOTÓN CERRAR */}
            <button
              type="button"
              onClick={() => setPreview(null)}
              className="absolute top-2 right-2 md:top-4 md:right-4 z-10 bg-white text-gray-800 rounded-full w-11 h-11 shadow-lg text-2xl font-bold hover:bg-gray-200 transition"
              aria-label="Cerrar vista previa"
            >
              ×
            </button>

            {/* IMAGEN ORIGINAL SIN DEFORMAR */}
            <Image
              src={selectedTemplate.image}
              alt={`Vista ampliada de plantilla ${selectedTemplate.name}`}
              width={selectedTemplate.width}
              height={selectedTemplate.height}
              sizes="90vw"
              className="max-w-full max-h-[85vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
              priority
            />

          </div>

        </div>

      )}

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 text-center py-6 mt-8 px-4">

        <p className="text-xs sm:text-sm">
          © 2026 OSCRIP - Web y Móvil. Todos los derechos reservados.
        </p>

      </footer>

    </main>
  );
}

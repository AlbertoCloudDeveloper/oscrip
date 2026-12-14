
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const templates = [
  {
    id: "minimal",
    name: "Minimal",
    description: "Diseño moderno, sencillo y elegante para tu tienda.",
    image: "/images/templates/minimal.webp",
  },
  {
    id: "profesional",
    name: "Profesional",
    description: "Una presentación organizada para destacar tu negocio.",
    image: "/images/templates/profesional.webp",
  },
  {
    id: "creativa",
    name: "Creativa",
    description: "Un diseño atractivo para expresar la identidad de tu marca.",
    image: "/images/templates/creativa.webp",
  },
];

export default function CreateStore() {
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-[#F3F4F6]">

      {/* NAVBAR */}
      <header className="bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white shadow-md">
        <nav className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">

          <Link href="/" className="text-2xl font-bold tracking-wide">
            OSCRIP
          </Link>

          <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
            <Link href="/" className="hover:text-purple-200">
              Inicio
            </Link>

            <Link href="/#servicios" className="hover:text-purple-200">
              Servicios
            </Link>

            <Link href="/#cursos" className="hover:text-purple-200">
              Cursos
            </Link>

            <Link href="/#software" className="hover:text-purple-200">
              Software
            </Link>

            <Link href="/#plantillas" className="hover:text-purple-200">
              Plantillas
            </Link>

            <Link href="/#about" className="hover:text-purple-200">
              About us
            </Link>

            <Link
              href="/login"
              className="bg-white text-[#5635C9] px-5 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Login
            </Link>
          </div>
        </nav>
      </header>

      {/* PRESENTACIÓN */}
      <section className="bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white px-6 py-12 text-center">

        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Crea tu tienda con OSCRIP
        </h1>

        <p className="text-white/90 max-w-2xl mx-auto text-base md:text-lg">
          Selecciona una plantilla y personaliza tu tienda
          con el diseño que mejor represente tu negocio.
        </p>

      </section>

      {/* PLANTILLAS */}
      <section className="max-w-7xl mx-auto px-6 py-12">

        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-900">
            Elige tu plantilla
          </h2>

          <p className="text-gray-500 mt-2">
            Dispones de tres diseños para comenzar a construir tu tienda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {templates.map((template) => (

            <article
              key={template.id}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 border border-gray-100"
            >

              {/* IMAGEN DE VISTA PREVIA */}
              <button
                type="button"
                onClick={() => setPreview(template.id)}
                className="relative w-full h-56 bg-gray-100 block overflow-hidden cursor-zoom-in"
                aria-label={`Ampliar plantilla ${template.name}`}
              >
                <Image
                  src={template.image}
                  alt={`Vista previa de plantilla ${template.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover hover:scale-105 transition duration-500"
                />

                <span className="absolute bottom-3 right-3 bg-black/65 text-white text-xs px-3 py-2 rounded-lg">
                  Ampliar imagen
                </span>
              </button>

              {/* INFORMACIÓN */}
              <div className="p-6">

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {template.name}
                </h3>

                <p className="text-gray-500 text-sm mb-6">
                  {template.description}
                </p>

                <Link
                  href={`/customize-store?template=${template.id}`}
                  className="block text-center bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white font-semibold py-3 rounded-lg hover:opacity-90 transition"
                >
                  Seleccionar plantilla
                </Link>

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* VISUALIZACIÓN AMPLIADA */}
      {preview && (

        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setPreview(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Vista ampliada de plantilla"
        >

          <div
            className="relative bg-white rounded-xl p-3 w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              onClick={() => setPreview(null)}
              className="absolute -top-4 -right-3 z-10 bg-white text-gray-800 rounded-full w-10 h-10 shadow-lg text-xl font-bold hover:bg-gray-200"
              aria-label="Cerrar vista previa"
            >
              ×
            </button>

            <div className="relative w-full aspect-video">

              <Image
                src={templates.find((item) => item.id === preview)!.image}
                alt={`Vista ampliada de ${preview}`}
                fill
                sizes="90vw"
                className="object-contain"
              />

            </div>

          </div>

        </div>

      )}

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 text-center py-6 mt-8">
        <p className="text-sm">
          © 2026 OSCRIP - Web y Móvil. Todos los derechos reservados.
        </p>
      </footer>

    </main>
  );
}

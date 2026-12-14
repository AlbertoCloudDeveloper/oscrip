
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    ["Inicio", "/"],
    ["Servicios", "/#servicios"],
    ["Cursos", "/#cursos"],
    ["Software", "/#software"],
    ["Plantillas", "/create-store"],
    ["About us", "/#about"],
  ];

  return (
    <main className="bg-[#F3F4F6] min-h-screen">

      {/* NAVBAR */}
      <header className="relative z-40 bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white shadow-md">

        <nav className="w-full px-4 py-4 grid grid-cols-[1fr_auto_1fr] items-center">

          {/* LOGO ANIMADO */}
          <div className="flex justify-start">

            <Link
              href="/"
              className="group relative inline-block text-2xl font-extrabold tracking-wide
              transition-all duration-300 hover:scale-110"
            >
              <span className="bg-gradient-to-r from-white via-purple-200 to-white
                bg-clip-text text-transparent
                transition-all duration-500
                group-hover:from-yellow-200
                group-hover:via-white
                group-hover:to-purple-200">
                OSCRIP
              </span>

              {/* Subrayado animado */}
              <span className="absolute -bottom-1 left-0 h-[3px] w-0
                bg-white rounded-full
                transition-all duration-500
                group-hover:w-full" />

              {/* Efecto luminoso */}
              <span className="absolute -top-1 -right-3 w-2 h-2
                rounded-full bg-purple-200 opacity-0
                group-hover:opacity-100
                group-hover:animate-ping" />
            </Link>

          </div>

          {/* MENÚ ESCRITORIO */}
          <div className="hidden lg:flex items-center justify-center gap-6 text-sm font-medium">

            {navLinks.map(([label, href]) => (

              <Link
                key={label}
                href={href}
                className="relative py-2 text-white/95
                transition-all duration-300
                hover:text-purple-200 hover:-translate-y-1
                after:absolute after:left-0 after:-bottom-1
                after:h-[2px] after:w-0 after:rounded-full
                after:bg-white after:transition-all after:duration-300
                hover:after:w-full"
              >
                {label}
              </Link>

            ))}

          </div>

          {/* LOGIN Y PERFIL */}
          <div className="hidden lg:flex items-center justify-end gap-4">

            <Link
              href="/login"
              className="font-medium text-sm
              transition-all duration-300
              hover:text-purple-200 hover:scale-110"
            >
              Login
            </Link>

            {/* CÍRCULO DE PERFIL */}
            <Link
              href="/login"
              aria-label="Acceder a mi cuenta"
              className="w-8 h-8 bg-white rounded-full
              shadow-sm border border-white/40
              transition-all duration-300
              hover:scale-125 hover:shadow-lg
              hover:bg-purple-100 active:scale-95"
            />

          </div>

          {/* BOTÓN MENÚ MÓVIL */}
          <div className="flex justify-end lg:hidden">

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex flex-col justify-center gap-1.5 p-2
              rounded-lg hover:bg-white/15 transition-all duration-300"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
            >

              <span className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`} />

              <span className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`} />

              <span className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`} />

            </button>

          </div>

        </nav>

        {/* MENÚ DESPLEGABLE MÓVIL */}
        <div
          className={`lg:hidden absolute top-full left-0 w-full
          bg-[#5635C9] shadow-xl overflow-hidden
          transition-all duration-300 ease-in-out
          ${
            menuOpen
              ? "max-h-[500px] opacity-100 visible"
              : "max-h-0 opacity-0 invisible"
          }`}
        >

          <div className="px-6 py-5 flex flex-col gap-3 text-sm font-medium">

            {navLinks.map(([label, href]) => (

              <Link
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-white/90 px-3 py-2 rounded-lg
                transition-all duration-300
                hover:text-white hover:translate-x-2
                hover:bg-white/10"
              >
                {label}
              </Link>

            ))}

            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="bg-white text-[#5635C9] text-center
              px-5 py-3 rounded-lg font-semibold
              transition-all duration-300
              hover:bg-purple-100 hover:scale-[1.02]"
            >
              Login
            </Link>

          </div>

        </div>

      </header>

      {/* HERO */}
      <section className="bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white py-16 md:py-16 px-6">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          {/* TEXTO */}
          <div>

            <h1 className="text-3xl sm:text-4xl font-bold mb-4">
              Potencia tu negocio con productos digitales
            </h1>

            <p className="mb-6 text-sm sm:text-base">
              Plataforma para vender servicios, cursos y software profesional.
            </p>

            <div className="flex flex-wrap gap-4">

              <Link
                href="/create-store"
                className="bg-white text-[#7C3AED] px-6 py-3 rounded-lg
                font-semibold transition-all duration-300
                hover:bg-purple-100 hover:scale-105 hover:shadow-lg
                active:scale-95"
              >
                Crea tu tienda
              </Link>

              <a
                href="/#cursos"
                className="border border-white px-6 py-3 rounded-lg
                transition-all duration-300
                hover:bg-white hover:text-[#7C3AED]
                hover:scale-105 active:scale-95"
              >
                Ver Cursos
              </a>

            </div>

          </div>

          {/* IMAGEN PRINCIPAL */}
          <div className="w-full rounded-xl overflow-hidden
            transition-all duration-500 hover:scale-[1.02]">

            <Image
              src="/images/hero-oscrip-1200.webp"
              alt="OSCRIP Web y Móvil"
              width={1200}
              height={375}
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="w-full h-auto object-contain"
            />

          </div>

        </div>

      </section>

      {/* CATEGORÍAS */}
      <section
        id="servicios"
        className="max-w-6xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 -mt-10 relative z-10"
      >

        {[
          {
            nombre: "Licencias",
            imagen: "/images/categorias/licencias.webp",
            descripcion: "Licencias y herramientas digitales"
          },
          {
            nombre: "Cursos Online",
            imagen: "/images/categorias/cursos.webp",
            descripcion: "Formación y aprendizaje online"
          },
          {
            nombre: "Servicios Profesionales",
            imagen: "/images/categorias/servicios.webp",
            descripcion: "Soluciones para tu negocio"
          },
          {
            nombre: "Software",
            imagen: "/images/categorias/software.webp",
            descripcion: "Aplicaciones y programas digitales"
          }
        ].map((item, index) => (

          <article
            key={index}
            className="bg-white p-4 rounded-xl shadow-lg
            hover:shadow-2xl hover:-translate-y-2
            transition-all duration-300"
          >

            <div className="relative h-32 rounded-lg overflow-hidden mb-4">

              <Image
                src={item.imagen}
                alt={item.nombre}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition-transform duration-500 hover:scale-110"
              />

            </div>

            <h3 className="font-bold">
              {item.nombre}
            </h3>

            <p className="text-sm text-gray-500 mb-3">
              {item.descripcion}
            </p>

            <a
              href="/#software"
              className="text-[#2563EB] font-semibold
              inline-block transition-all duration-300
              hover:text-[#7C3AED] hover:translate-x-1"
            >
              Ver más →
            </a>

          </article>

        ))}

      </section>

      {/* PRODUCTOS DESTACADOS */}
      <section
        id="software"
        className="max-w-6xl mx-auto p-6"
      >

        <h2 className="text-2xl font-bold mb-6">
          Productos Destacados
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

          {[
            {
              nombre: "Servicio Profesional",
              imagen: "/images/productos/producto-1.webp",
              descripcion: "Soluciones profesionales para tu negocio",
              precio: "$99 USD"
            },
            {
              nombre: "Curso Online",
              imagen: "/images/productos/producto-2.webp",
              descripcion: "Aprende nuevas habilidades digitales",
              precio: "$49 USD"
            },
            {
              nombre: "Licencia Digital",
              imagen: "/images/productos/producto-3.webp",
              descripcion: "Herramientas para mejorar tu productividad",
              precio: "$29 USD"
            },
            {
              nombre: "Software Profesional",
              imagen: "/images/productos/producto-4.webp",
              descripcion: "Software para gestionar tus actividades",
              precio: "$79 USD"
            }
          ].map((item, index) => (

            <article
              key={index}
              className="bg-white p-4 rounded-xl shadow
              hover:shadow-xl hover:-translate-y-1
              transition-all duration-300"
            >

              <div className="relative h-40 rounded-lg overflow-hidden mb-4">

                <Image
                  src={item.imagen}
                  alt={item.nombre}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover transition-transform duration-500 hover:scale-110"
                />

              </div>

              <h3 className="font-bold">
                {item.nombre}
              </h3>

              <p className="text-gray-500 text-sm mb-2">
                {item.descripcion}
              </p>

              <p className="font-bold mb-3">
                {item.precio}
              </p>

              <button
                className="bg-[#2563EB] text-white px-4 py-2
                rounded w-full transition-all duration-300
                hover:bg-[#7C3AED] hover:shadow-md active:scale-95"
              >
                Ver Producto
              </button>

            </article>

          ))}

        </div>

      </section>

      {/* SIDEBAR INFO */}
      <section
        id="about"
        className="max-w-6xl mx-auto p-6 grid md:grid-cols-3 gap-6"
      >

        {/* AYUDA */}
        <div className="bg-white p-6 rounded-xl shadow
          hover:shadow-lg transition-all duration-300">

          <h3 className="font-bold mb-2">
            ¿Te ayudamos a vender?
          </h3>

          <p className="text-gray-500 mb-4">
            Aprende a usar la plataforma fácilmente
          </p>

          <button className="bg-[#2563EB] text-white px-4 py-2 rounded
            hover:bg-[#7C3AED] transition-all duration-300">
            Ver tutoriales
          </button>

        </div>

        {/* CATEGORÍAS */}
        <div className="bg-white p-6 rounded-xl shadow
          hover:shadow-lg transition-all duration-300">

          <h3 className="font-bold mb-3">
            Top Categorías
          </h3>

          <ul className="space-y-2 text-gray-600">
            <li>✔ Licencias</li>
            <li>✔ Cursos</li>
            <li>✔ Servicios</li>
            <li>✔ Software</li>
          </ul>

        </div>

        {/* INFORMACIÓN */}
        <div className="bg-gradient-to-r from-[#7C3AED] to-[#2563EB]
          text-white p-6 rounded-xl
          hover:shadow-xl transition-all duration-300">

          <h3 className="font-bold mb-2">
            ¿Cómo funciona?
          </h3>

          <p className="mb-4">
            Aprende a vender productos digitales en OSCRIP
          </p>

          <button className="bg-white text-[#7C3AED] px-4 py-2
            rounded font-semibold hover:bg-purple-100
            transition-all duration-300">
            Ver video
          </button>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white text-center p-6 mt-10">

        <p className="text-sm">
          © 2026 OSCRIP - Plataforma SaaS. Todos los derechos reservados.
        </p>

      </footer>

    </main>
  );
}

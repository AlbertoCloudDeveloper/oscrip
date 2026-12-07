import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-[#F3F4F6] min-h-screen">

      {/* NAVBAR */}
      <nav className="bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white p-4 flex justify-between items-center">

        <h1 className="text-xl font-bold">OSCRIP</h1>

        <div className="hidden md:flex gap-6">
          <a href="#">Inicio</a>
          <a href="#">Servicios</a>
          <a href="#">Cursos</a>
          <a href="#">Software</a>
          <a href="/create-store">Plantillas</a>
          <a href="#">About us</a>
        </div>

        <div className="flex gap-4 items-center">
          <a href="/login">Login</a>
          <div className="w-8 h-8 bg-white rounded-full"></div>
        </div>

      </nav>

      {/* HERO */}
      <section className="bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white py-20 px-6">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h1 className="text-4xl font-bold mb-4">
              Potencia tu negocio con productos digitales
            </h1>

            <p className="mb-6">
              Plataforma para vender servicios, cursos y software profesional.
            </p>

            <div className="flex gap-4">
              <a
                href="/create-store"
                className="bg-white text-[#7C3AED] px-6 py-3 rounded-lg font-semibold"
              >
                Crea tu tienda
              </a>

              <button className="border border-white px-6 py-3 rounded-lg">
                Ver Cursos
              </button>
            </div>
          </div>

          {/* Imagen principal */}
          <div className="h-60 rounded-xl overflow-hidden">
            <Image
              src="/images/hero-oscrip.png"
              alt="Plataforma OSCRIP de productos digitales"
              width={900}
              height={600}
              priority
              className="w-full h-full object-cover"
            />
          </div>

        </div>

      </section>

      {/* CATEGORÍAS */}
      <section className="max-w-6xl mx-auto p-6 grid md:grid-cols-4 gap-6 -mt-10">

        {[
          "Licencias",
          "Cursos Online",
          "Servicios Profesionales",
          "Software"
        ].map((item, index) => (
          <div key={index} className="bg-white p-5 rounded-xl shadow-lg">

            <div className="h-24 bg-gradient-to-r from-[#7C3AED] to-[#2563EB] rounded mb-4"></div>

            <h3 className="font-bold">{item}</h3>

            <p className="text-sm text-gray-500 mb-3">
              Explora servicios digitales
            </p>

            <button className="text-[#2563EB] font-semibold">
              Ver más →
            </button>

          </div>
        ))}

      </section>

      {/* PRODUCTOS DESTACADOS */}
      <section className="max-w-6xl mx-auto p-6">

        <h2 className="text-2xl font-bold mb-6">
          Productos Destacados
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          {[1,2,3,4].map((item) => (
            <div key={item} className="bg-white p-4 rounded-xl shadow">

              <div className="h-32 bg-gray-200 rounded mb-4"></div>

              <h3 className="font-bold">Servicio Profesional</h3>

              <p className="text-gray-500 text-sm mb-2">
                Descripción del servicio
              </p>

              <p className="font-bold mb-3">$99 USD</p>

              <button className="bg-[#2563EB] text-white px-4 py-2 rounded w-full">
                Ver Producto
              </button>

            </div>
          ))}

        </div>

      </section>

      {/* SIDEBAR INFO */}
      <section className="max-w-6xl mx-auto p-6 grid md:grid-cols-3 gap-6">

        {/* AYUDA */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-bold mb-2">¿Te ayudamos a vender?</h3>
          <p className="text-gray-500 mb-4">
            Aprende a usar la plataforma fácilmente
          </p>
          <button className="bg-[#2563EB] text-white px-4 py-2 rounded">
            Ver tutoriales
          </button>
        </div>

        {/* CATEGORÍAS */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-bold mb-3">Top Categorías</h3>

          <ul className="space-y-2 text-gray-600">
            <li>✔ Licencias</li>
            <li>✔ Cursos</li>
            <li>✔ Servicios</li>
            <li>✔ Software</li>
          </ul>
        </div>

        {/* INFO */}
        <div className="bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white p-6 rounded-xl">
          <h3 className="font-bold mb-2">¿Cómo funciona?</h3>
          <p className="mb-4">
            Aprende a vender productos digitales en OSCRIP
          </p>
          <button className="bg-white text-[#7C3AED] px-4 py-2 rounded">
            Ver video
          </button>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white text-center p-6 mt-10">
        © 2026 OSCRIP - Plataforma SaaS
      </footer>

    </main>
  );
}
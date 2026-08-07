"use client";
import { useState } from "react";

export default function Dashboard() {
  const [services, setServices] = useState([
    { name: "Diseño de logo", price: "$50" },
  ]);

  const addService = () => {
    setServices([
      ...services,
      { name: "Nuevo servicio", price: "$0" },
    ]);
  };

  return (
    <main className="min-h-screen flex bg-[#F3F4F6]">

      {/* SIDEBAR */}
      <aside className="w-64 bg-gradient-to-b from-[#7C3AED] to-[#2563EB] text-white p-6">

        <h2 className="text-xl font-bold mb-6">OSCRIP</h2>

        <nav className="space-y-4">
          <p className="hover:opacity-80 cursor-pointer">Dashboard</p>
          <p className="hover:opacity-80 cursor-pointer">Mi tienda</p>
          <p className="hover:opacity-80 cursor-pointer">Servicios</p>
          <p className="hover:opacity-80 cursor-pointer">Configuración</p>
        </nav>

      </aside>

      {/* CONTENIDO */}
      <section className="flex-1 p-6">

        <h1 className="text-2xl font-bold mb-6 text-[#1F2937]">
          Panel de administración
        </h1>

        {/* BOTÓN */}
        <button
          onClick={addService}
          className="bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white px-4 py-2 rounded-lg mb-6"
        >
          + Agregar servicio
        </button>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-6">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-5 rounded-xl shadow-lg hover:shadow-xl transition"
            >
              <h3 className="font-bold">{service.name}</h3>
              <p className="text-gray-500 mb-3">{service.price}</p>

              <button className="text-[#2563EB] font-semibold">
                Editar
              </button>
            </div>
          ))}

        </div>

      </section>

    </main>
  );
}
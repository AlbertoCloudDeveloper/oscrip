"use client";
import { useState } from "react";

export default function CustomizeStore() {
  const [name, setName] = useState("Mi tienda");
  const [color, setColor] = useState("#7C3AED");
  const [description, setDescription] = useState("Descripción de la tienda");

  return (
    <main className="min-h-screen bg-[#F3F4F6] p-6 grid md:grid-cols-2 gap-6">

      {/* FORMULARIO */}
      <div className="bg-white p-6 rounded-xl shadow-lg">

        <h2 className="text-xl font-bold mb-4">
          Personaliza tu tienda
        </h2>

        <label className="block mb-1">Nombre</label>
        <input
          className="w-full p-3 border rounded mb-4"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label className="block mb-1">Color principal</label>
        <input
          type="color"
          className="w-full mb-4"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />

        <label className="block mb-1">Descripción</label>
        <textarea
          className="w-full p-3 border rounded mb-4"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <a
          href="/dashboard"
          className="block text-center bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white p-3 rounded-lg"
        >
          Guardar tienda
        </a>

      </div>

      {/* PREVIEW */}
      <div className="bg-white p-6 rounded-xl shadow-lg">

        <h2 className="text-xl font-bold mb-4">
          Vista previa
        </h2>

        <div className="border rounded-lg overflow-hidden">

          <div
            className="p-4 text-white"
            style={{ backgroundColor: color }}
          >
            <h3 className="font-bold">{name}</h3>
          </div>

          <div className="p-4">
            <p>{description}</p>

            <button
              className="mt-4 px-4 py-2 text-white rounded"
              style={{ backgroundColor: color }}
            >
              Comprar servicio
            </button>
          </div>

        </div>

      </div>

    </main>
  );
}
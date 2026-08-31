"use client";

import { FormEvent, useState } from "react";

export default function RegisterPage() {
  const [nombres, setNombres] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [telefono, setTelefono] = useState("");

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setMensaje("");
    setError("");

    try {
      const response = await fetch(
        "https://oscrip-backend.vercel.app/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nombres,
            apellidos,
            email,
            password,
            telefono,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "No fue posible registrar el usuario.");
        return;
      }

      setMensaje(data.message || "Usuario registrado correctamente.");

      setNombres("");
      setApellidos("");
      setEmail("");
      setPassword("");
      setTelefono("");
    } catch (error) {
      console.error("Error al conectar con el servidor:", error);
      setError(
        "No fue posible conectar con el servidor. Verifica que el backend esté activo."
      );
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#7C3AED] to-[#2563EB]">

      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">

        <h1 className="text-2xl font-bold text-center text-[#7C3AED] mb-6">
          Crear cuenta en OSCRIP
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            value={nombres}
            onChange={(e) => setNombres(e.target.value)}
            className="w-full p-3 border rounded-lg"
            placeholder="Nombres"
            required
          />

          <input
            type="text"
            value={apellidos}
            onChange={(e) => setApellidos(e.target.value)}
            className="w-full p-3 border rounded-lg"
            placeholder="Apellidos"
            required
          />

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border rounded-lg"
            placeholder="Correo electrónico"
            required
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border rounded-lg"
            placeholder="Contraseña"
            required
          />

          <input
            type="tel"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            className="w-full p-3 border rounded-lg"
            placeholder="Teléfono"
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white p-3 rounded-lg"
          >
            Registrarse
          </button>

        </form>

        {mensaje && (
          <p className="text-green-600 text-center mt-4">
            {mensaje}
          </p>
        )}

        {error && (
          <p className="text-red-600 text-center mt-4">
            {error}
          </p>
        )}

        <button
          type="button"
          className="w-full mt-4 bg-red-500 text-white p-3 rounded-lg"
        >
          Registrarse con Google
        </button>

        <p className="text-center text-sm mt-4">
          ¿Ya tienes cuenta?{" "}
          <a
            href="/login"
            className="text-[#2563EB] font-semibold"
          >
            Inicia sesión
          </a>
        </p>

      </div>

    </main>
  );
}
"use client";

import { FormEvent, useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setMensaje("");
    setError("");

    try {
      const response = await fetch(
        "https://oscrip-backend.vercel.app/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Error al iniciar sesión.");
        return;
      }

      setMensaje(data.message || "Inicio de sesión exitoso.");

      console.log("Usuario autenticado:", data.user);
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

        <h1 className="text-2xl font-bold text-center mb-2 text-[#7C3AED]">
          OSCRIP
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Inicia sesión en tu cuenta
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Correo electrónico"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
            required
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Contraseña"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
            required
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white p-3 rounded-lg font-semibold"
          >
            Iniciar sesión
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

        <p className="text-center text-sm mt-4">
          ¿No tienes cuenta?{" "}
          <a
            href="/register"
            className="text-[#2563EB] font-semibold"
          >
            Regístrate
          </a>
        </p>

      </div>

    </main>
  );
}
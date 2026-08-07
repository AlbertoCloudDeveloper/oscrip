"use client";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#7C3AED] to-[#2563EB]">

      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">

        <h1 className="text-2xl font-bold text-center mb-2 text-[#7C3AED]">
          OSCRIP
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Inicia sesión en tu cuenta
        </p>

        <form className="space-y-4">

          <input
            type="email"
            placeholder="Correo electrónico"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
          />

          <input
            type="password"
            placeholder="Contraseña"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white p-3 rounded-lg font-semibold"
          >
            Iniciar sesión
          </button>

        </form>

        <p className="text-center text-sm mt-4">
          ¿No tienes cuenta?{" "}
          <a href="/register" className="text-[#2563EB] font-semibold">
            Regístrate
          </a>
        </p>

      </div>

    </main>
  );
}
"use client";

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#7C3AED] to-[#2563EB]">

      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">

        <h1 className="text-2xl font-bold text-center text-[#7C3AED] mb-6">
          Crear cuenta en OSCRIP
        </h1>

        <form className="space-y-4">

          <input className="w-full p-3 border rounded-lg" placeholder="Nombre completo" />
          <input className="w-full p-3 border rounded-lg" placeholder="Correo electrónico" />
          <input className="w-full p-3 border rounded-lg" placeholder="Contraseña" />

          <button className="w-full bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white p-3 rounded-lg">
            Registrarse
          </button>

        </form>

        <button className="w-full mt-4 bg-red-500 text-white p-3 rounded-lg">
          Registrarse con Google
        </button>

        <p className="text-center text-sm mt-4">
          ¿Ya tienes cuenta?{" "}
          <a href="/login" className="text-[#2563EB] font-semibold">
            Inicia sesión
          </a>
        </p>

      </div>

    </main>
  );
}
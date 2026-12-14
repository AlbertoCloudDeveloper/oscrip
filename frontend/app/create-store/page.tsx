import Link from "next/link";

export default function CreateStore() {
  return (
    <main className="min-h-screen bg-[#F3F4F6] p-8">

    <Link href="/" className="text-xl font-bold">
      OSCRIP
    </Link>

      <h1 className="text-3xl font-bold text-center mb-10">
        Elige una plantilla
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {["Minimal", "Profesional", "Creativa"].map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition"
          >

            <div className="h-40 bg-gradient-to-r from-[#7C3AED] to-[#2563EB] rounded mb-4"></div>

            <h2 className="font-bold text-lg">{item}</h2>

            <p className="text-gray-500 text-sm mb-4">
              Plantilla moderna para tu tienda
            </p>

            <a
              href="/customize-store"
              className="block text-center bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white p-2 rounded-lg"
            >
              Seleccionar
            </a>

          </div>
        ))}

      </div>

    </main>
  );
}
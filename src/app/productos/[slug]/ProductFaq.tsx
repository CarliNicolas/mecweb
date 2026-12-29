import Link from "next/link";

// Preguntas frecuentes de enfriadores evaporativos.
// Temperaturas: cálculo de bulbo húmedo con 80 % de eficiencia del panel (aproximadas).
const FAQ: { q: string; a: string }[] = [
  {
    q: "¿Cómo enfría un enfriador evaporativo industrial?",
    a: "El ventilador hace pasar el aire exterior por paneles de celulosa mojados. El agua se evapora y le saca calor al aire, que entra a la nave más fresco. No usa compresor ni gas refrigerante.",
  },
  {
    q: "¿Sirve con los portones abiertos?",
    a: "Sí, y además necesita una salida de aire. El equipo mete aire nuevo todo el tiempo y empuja al aire caliente hacia afuera. Por eso se usa en talleres, depósitos, plantas de producción y bodegas.",
  },
  {
    q: "¿Cuándo no es la mejor opción?",
    a: "En zonas muy húmedas enfría menos. Tampoco alcanza cuando un proceso exige una temperatura o una humedad exactas. En esos casos lo hablamos antes de cotizar y vemos otra solución.",
  },
  {
    q: "¿Qué mantenimiento lleva?",
    a: "Limpieza periódica de la bandeja de agua y de los paneles, y control de la bomba y el ventilador. La frecuencia depende de la dureza del agua y del polvo del lugar.",
  },
  {
    q: "¿Qué datos hacen falta para cotizar?",
    a: "Largo, ancho y alto del lugar, ciudad, actividad, cantidad de personas, máquinas que generan calor y aberturas disponibles. Con fotos o un plano avanzamos más rápido.",
  },
];

const TEMPERATURAS = [
  ["15 %", "23 °C"],
  ["25 %", "26 °C"],
  ["40 %", "29 °C"],
];

export default function ProductFaq() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--mecsa-bg,#f7f7f7)]">
      <div className="max-w-4xl mx-auto">
        <h2 className="mecsa-section-title text-center mb-12">Preguntas frecuentes</h2>

        <h3 className="text-xl font-semibold text-[var(--mecsa-text)] mb-3">
          ¿Cuánto baja la temperatura?
        </h3>
        <p className="text-[var(--mecsa-text-light)] mb-4 leading-relaxed">
          Depende de la humedad: cuanto más seco es el aire, más enfría. Con 38 °C afuera, el aire
          sale del equipo a estas temperaturas aproximadas:
        </p>
        <table className="w-full mb-2 bg-white rounded-lg overflow-hidden text-left">
          <thead>
            <tr className="border-b border-gray-200 text-[var(--mecsa-text)]">
              <th className="p-3 font-semibold">Humedad del aire exterior</th>
              <th className="p-3 font-semibold">Aire a la salida</th>
            </tr>
          </thead>
          <tbody>
            {TEMPERATURAS.map(([humedad, salida]) => (
              <tr key={humedad} className="border-b border-gray-100 text-[var(--mecsa-text-light)]">
                <td className="p-3">{humedad}</td>
                <td className="p-3">{salida}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-sm text-[var(--mecsa-text-light)] mb-10">
          Cálculo con 80 % de eficiencia del panel. El valor real depende del equipo y del lugar.
        </p>

        <div className="space-y-8">
          {FAQ.map(({ q, a }) => (
            <div key={q}>
              <h3 className="text-xl font-semibold text-[var(--mecsa-text)] mb-2">{q}</h3>
              <p className="text-[var(--mecsa-text-light)] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/cotizar" className="mecsa-btn inline-block">
            Solicitar presupuesto
          </Link>
        </div>
      </div>
    </section>
  );
}

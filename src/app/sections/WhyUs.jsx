const reasons = [
  {
    icon: "⚡",
    title: "Respuesta en 24 horas",
    desc: "Coordinamos turno por WhatsApp y te damos solución el mismo día o al siguiente.",
  },
  {
    icon: "🛡️",
    title: "Datos 100% protegidos",
    desc: "Toda sesión remota es cifrada. Nunca accedemos a archivos sin tu autorización explícita.",
  },
  {
    icon: "📍",
    title: "Quilmes y Zona Sur",
    desc: "Atendemos a domicilio en toda la zona sur del GBA. Sin costo de traslado para reparaciones.",
  },
  {
    icon: "💰",
    title: "Precio justo, sin sorpresas",
    desc: "Presupuesto previo y gratuito. Si no lo reparamos, no cobramos diagnóstico.",
  },
];

export default function WhyUs() {
  return (
    <section id="nosotros" className="py-28 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-green-500 tracking-widest uppercase">
            ¿Por qué VillTech?
          </span>
          <h2 className="text-4xl md:text-5xl font-black mt-3 tracking-tight">
            El servicio que tu equipo merece
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="bg-zinc-900 p-7 rounded-2xl border border-zinc-800 hover:border-green-500 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-3xl mb-4">{r.icon}</div>
              <h3 className="font-bold text-white mb-2 text-base">{r.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
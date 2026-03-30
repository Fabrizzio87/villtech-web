const services = [
  {
    icon: "💻",
    title: "Notebooks & PC",
    desc: "Diagnóstico completo, mantenimiento preventivo y reparación física de hardware.",
    tag: "Hardware",
  },
  {
    icon: "📱",
    title: "Celulares & Tablets",
    desc: "Cambio de pantallas, baterías y módulos de carga. Todas las marcas: Samsung, Xiaomi y más.",
    tag: "Móviles",
  },
  {
    icon: "⚙️",
    title: "Software & Drivers",
    desc: "Instalación de Windows/Linux, optimización del sistema y configuración de drivers específicos.",
    tag: "Software",
  },
  {
    icon: "🤖",
    title: "Asesoramiento en IA",
    desc: "Te enseñamos a usar herramientas de inteligencia artificial para tu trabajo o negocio.",
    tag: "Innovación",
  },
  {
    icon: "🌐",
    title: "Redes & Impresoras",
    desc: "Configuración de routers, repetidores WiFi, impresoras de red y entornos hogareños o de oficina.",
    tag: "Redes",
  },
  {
    icon: "🔒",
    title: "Backup & Recuperación",
    desc: "Resguardo seguro de tus archivos, recuperación de datos y protección ante fallas críticas.",
    tag: "Seguridad",
  },
];

export default function DetailedServices() {
  return (
    <section id="servicios" className="py-28 bg-zinc-950">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-green-500 tracking-widest uppercase">
            Servicios
          </span>
          <h2 className="text-4xl md:text-5xl font-black mt-3 mb-4 tracking-tight">
            ¿En qué podemos ayudarte?
          </h2>
          <p className="text-zinc-500 max-w-xl mx-auto">
            Soluciones técnicas reales para hogares, profesionales y pequeñas empresas.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((item) => (
            <div
              key={item.title}
              className="group relative bg-zinc-900 p-8 rounded-2xl border border-zinc-800 hover:border-green-500 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Glow hover effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

              <div className="relative">
                {/* Icon + tag */}
                <div className="flex items-start justify-between mb-5">
                  <span className="text-3xl">{item.icon}</span>
                  <span className="text-[10px] font-semibold text-green-500 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-full">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold mb-2 group-hover:text-green-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

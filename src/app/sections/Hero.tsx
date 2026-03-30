export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
      {/* Imagen de fondo */}
      <img
        src="/imagen/hero-bg.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center opacity-20"
      />

      {/* Fondo con grid sutil tipo tech */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,197,94,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Gradiente radial central */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,0.07)_0%,transparent_70%)]" />

      {/* Línea decorativa superior */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/50 to-transparent" />

      {/* Contenido */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-zinc-800 bg-zinc-900/60 backdrop-blur-sm text-xs text-zinc-400 px-4 py-2 rounded-full mb-8">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Disponible para consultas — Cobertura:Zona sur, norte y oeste.
        </div>

        {/* Título */}
        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-none tracking-tighter">
          Tecnología clara,
          <br />
          <span className="text-green-500">soporte profesional.</span>
        </h1>

        {/* Bajada */}
        <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          Reparación de notebooks, PC y celulares. Soporte remoto, configuraciones y asesoramiento en IA.
        </p>

       {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* BOTÓN WHATSAPP */}
          <a
            href="https://wa.me/5491133579753" // Reemplazá con tu número real
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-green-600 hover:bg-green-500 text-white font-bold px-10 py-4 rounded-xl transition-all duration-200 hover:scale-105 text-center"
          >
            Contactar por WhatsApp
          </a>
          
          {/* BOTÓN SERVICIOS */}
          <a
            href="#servicios"
            className="w-full sm:w-auto border border-zinc-700 hover:border-green-500 text-zinc-300 hover:text-white font-semibold px-10 py-4 rounded-xl transition-all duration-200 text-center"
          >
            Ver servicios
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-6 max-w-xl mx-auto border-t border-zinc-900 pt-10">
          {[
            { value: "+100", label: "Consultas/Reparaciones, resueltas" },
            { value: "100%", label: "Datos protegidos" },
            { value: "24hs", label: "Respuesta garantizada" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-black text-green-400">{stat.value}</div>
              <div className="text-xs text-zinc-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Gradiente fade al fondo */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
const steps = [
  { n: "01", title: "Contacto por WhatsApp", desc: "Contanos el problema en detalle y coordinamos el turno." },
  { n: "02", title: "Conexión segura", desc: "Te enviamos el acceso cifrado. Solo vemos lo necesario." },
  { n: "03", title: "Problema resuelto", desc: "Intervención rápida y efectiva. Resultado garantizado." },
];

export default function SecurityRemote() {
  return (
    <section id="soporte" className="py-28 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left: texto */}
          <div>
            <span className="text-xs font-semibold text-green-500 tracking-widest uppercase">
              Soporte remoto
            </span>
            <h2 className="text-4xl md:text-5xl font-black mt-3 mb-5 tracking-tight">
              Resolvemos tu problema<br />sin que te muevas.
            </h2>
            <p className="text-zinc-400 mb-10 leading-relaxed">
              Acceso remoto seguro con conexión cifrada de extremo a extremo.
              Diagnóstico inmediato y solución en vivo, sin costos de traslado.
              Atendemos hogares y empresas de toda la Argentina.
            </p>

            <a
              href="https://wa.me/5491133579753"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 hover:bg-green-500 text-white font-bold px-10 py-4 rounded-xl transition-all duration-200 hover:scale-105"
            >
              Solicitar soporte remoto →
            </a>
          </div>

          {/* Right: pasos */}
          <div className="flex flex-col gap-6">
            {steps.map((step) => (
              <div
                key={step.n}
                className="flex items-start gap-5 bg-zinc-900 p-6 rounded-2xl border border-zinc-800 hover:border-green-500 transition-all duration-300 group"
              >
                <span className="shrink-0 text-2xl font-black text-green-500/40 group-hover:text-green-500 transition-colors font-mono">
                  {step.n}
                </span>
                <div>
                  <h3 className="font-bold text-white mb-1 group-hover:text-green-400 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

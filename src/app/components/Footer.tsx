const services = [
  "Reparación de notebooks",
  "Reparación de celulares",
  "Soporte remoto",
  "Configuración de redes",
  "Backup y recuperación",
  "Asesoramiento en IA",
];

const social = [
  { label: "Instagram", href: "https://www.instagram.com/villtech.soporte", icon: "📸" },
  { label: "WhatsApp", href: "https://wa.me/5491133579753", icon: "💬" },
  { label: "MercadoLibre", href: "https://mercadolibre.com.ar", icon: "🛒" },
];

export default function Footer() {
  return (
    <footer id="contacto" className="bg-zinc-950 border-t border-zinc-900">

      {/* CTA band */}
      <div className="bg-green-600 py-8 px-6 text-center">
        <p className="text-white font-black text-2xl md:text-3xl mb-2 tracking-tight">
          ¿Tu equipo tiene problemas? Escribinos ahora.
        </p>
        <p className="text-green-100 text-sm mb-5">Respuesta garantizada en menos de 24 horas.</p>
        <a
          href="https://wa.me/54911133579753"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-green-700 font-black px-10 py-3 rounded-xl hover:bg-green-50 transition-all duration-200 hover:scale-105"
        >
          Contactar por WhatsApp →
        </a>
      </div>

      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="md:col-span-2">
          <p className="text-2xl font-black tracking-tighter mb-3">
            <span className="text-green-500">VILL</span>
            <span className="text-white">TECH</span>
          </p>
          <p className="text-zinc-500 text-sm leading-relaxed max-w-xs mb-5">
            Servicio técnico IT profesional en Quilmes y zona sur del GBA.
            Soporte remoto para toda Argentina.
          </p>
          <div className="flex gap-4">
            {social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-zinc-800 hover:bg-green-600 border border-zinc-700 hover:border-green-600 rounded-lg flex items-center justify-center text-base transition-all duration-200"
                aria-label={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Servicios */}
        <div>
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-4">Servicios</p>
          <ul className="space-y-2.5">
            {services.map((s) => (
              <li key={s}>
                <a href="#servicios" className="text-zinc-500 hover:text-green-400 text-sm transition-colors">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-4">Contacto</p>
          <ul className="space-y-3 text-sm text-zinc-500">
            <li className="flex items-start gap-2">
              <span>📍</span>
              <span>Quilmes, Buenos Aires<br />Argentina</span>
            </li>
            <li className="flex items-center gap-2">
              <span>✉️</span>
              <a href="mailto:info@villtech.com.ar" className="hover:text-green-400 transition-colors">
                info@villtech.com.ar
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span>📞</span>
              <a href="https://wa.me/5491133579753" className="hover:text-green-400 transition-colors">
                +54 9 11 3357-9753
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span>🕐</span>
              <span>Lun–Sáb: 9 a 20 hs</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-zinc-900 py-5 px-6 text-center">
        <p className="text-zinc-700 text-xs">
          © {new Date().getFullYear()} VillTech · Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
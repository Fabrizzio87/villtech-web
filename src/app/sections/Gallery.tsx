export default function Gallery() {
  return (
    <section className="py-28 bg-black border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <span className="text-xs font-semibold text-green-500 tracking-widest uppercase">
          Seguinos
        </span>
        <h2 className="text-4xl md:text-5xl font-black mt-3 mb-4 tracking-tight">
          Mirá nuestro trabajo en redes
        </h2>
        <p className="text-zinc-500 max-w-xl mx-auto mb-10">
          Subimos reparaciones, tips de tecnología y novedades seguido.
          Seguinos para no perderte nada.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          {/* BOTÓN INSTAGRAM */}
          <a
            href="https://www.instagram.com/villtech.soporte"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-green-500 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200"
          >
            <span className="text-xl">📸</span>
            Instagram · @villtech.soporte
          </a>

          {/* BOTÓN TIKTOK */}
          <a
            href="https://tiktok.com/@villtech"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-green-500 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200"
          >
            <span className="text-xl">🎵</span>
            TikTok · @villtech
          </a>
        </div>
      </div>
    </section>
  );
}
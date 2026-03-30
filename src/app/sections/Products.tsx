"use client"
import { useState, useEffect } from "react";
import { products, Product } from "../../data/products";
import { formatPriceARS } from "../../data/config";

const categories = ["Todos", "Celulares", "Notebooks", "Tablets"];

export default function Products() {
  const [active, setActive] = useState("Todos");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filtered = active === "Todos" ? products : products.filter((p) => p.cat === active);

  return (
    <section id="productos" className="py-28 bg-black text-white border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Encabezado */}
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-green-500 tracking-widest uppercase">Tienda VillTech</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3 mb-4 tracking-tight">Equipamiento IT</h2>
          <p className="text-zinc-500 max-w-xl mx-auto italic">
            "Seleccionados por expertos para asegurar tu rendimiento."
          </p>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                active === cat
                  ? "bg-green-600 border-green-600 text-white"
                  : "border-zinc-800 text-zinc-500 hover:border-green-500 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grilla de Productos */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <div
              key={product.name}
              onClick={() => setSelectedProduct(product)}
              className="group bg-zinc-950 rounded-2xl border border-zinc-900 hover:border-green-500/50 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col"
            >
              {/* Contenedor Imagen */}
              <div className="relative h-60 bg-zinc-900/50 flex items-center justify-center">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-contain p-6 transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3">
                   <span className={`text-[10px] font-bold text-white px-2 py-1 rounded-md uppercase tracking-tighter ${product.badgeColor}`}>
                    {product.badge}
                  </span>
                </div>
              </div>

              {/* Contenido Card */}
              <div className="p-6 flex-grow flex flex-col">
              <div className="flex justify-between items-start mb-2">
                {/* Tier dinámico */}
                <p className="text-xs text-green-500 font-mono">{product.tier || 'Uso General'}</p>
                
                {/* PRECIO AUTOMÁTICO: Aquí usamos la función de conversión */}
                <p className="text-green-400 font-black text-lg">
                  {formatPriceARS(product.priceUSD, product.cat)} 
                </p>
              </div>
                <h3 className="font-bold text-zinc-100 text-lg mb-4 leading-tight group-hover:text-green-400 transition-colors">
                  {product.name}
                </h3>
                
                <button className="mt-auto w-full bg-zinc-900 border border-zinc-800 text-zinc-300 py-2 rounded-xl text-sm font-semibold group-hover:bg-green-600 group-hover:text-white group-hover:border-green-600 transition-all">
                  Ver detalles
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>


      {/* Modal de Detalle con Carrusel */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </section>
  );
}

// --- SUB-COMPONENTE: MODAL CON CARRUSEL Y ZOOM ---
function ProductModal({ product, onClose }: { product: Product, onClose: () => void }) {
  const [mainImg, setMainImg] = useState(product.img);
  const [zoom, setZoom] = useState(false);
  const allImages = product.images || [product.img];

  // Cerrar modal con ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
      <div className="bg-zinc-950 border border-zinc-800 w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl flex flex-col md:flex-row">
        
        {/* Lado Izquierdo: Galería */}
        <div className="md:w-1/2 p-6 flex flex-col gap-4 border-r border-zinc-900 bg-zinc-900/20">
          <div 
            className="relative h-80 md:h-[450px] bg-black rounded-2xl overflow-hidden cursor-zoom-in"
            onMouseEnter={() => setZoom(true)}
            onMouseLeave={() => setZoom(false)}
          >
            <img 
              src={mainImg} 
              alt={product.name}
              className={`w-full h-full object-contain transition-transform duration-300 ${zoom ? 'scale-150' : 'scale-100'}`}
            />
          </div>
          
          {/* Miniaturas */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {allImages.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setMainImg(img)}
                className={`flex-shrink-0 w-20 h-20 rounded-lg border-2 overflow-hidden transition-all ${mainImg === img ? 'border-green-500' : 'border-zinc-800 opacity-50'}`}
              >
                <img src={img} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Lado Derecho: Info y Compra */}
        <div className="md:w-1/2 p-8 flex flex-col">
          <button onClick={onClose} className="self-end text-zinc-500 hover:text-white transition-colors">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <span className="text-green-500 font-mono text-sm mb-2">{product.cat} • {product.tier}</span>
          <h2 className="text-3xl font-black text-white mb-4">{product.name}</h2>
          <p className="text-green-400 font-black text-lg">
            {formatPriceARS(product.priceUSD, product.cat)} 
          </p>

          <div className="mb-8">
            <h4 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-3">Especificaciones</h4>
            <ul className="grid grid-cols-1 gap-2">
              {product.specs.map((spec, i) => (
                <li key={i} className="flex items-center gap-3 text-zinc-300 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto space-y-3">
            <a 
              href={`https://wa.me/5491133579753?text=${encodeURIComponent(product.whatsapp)}`}
              target="_blank"
              className="flex items-center justify-center gap-3 w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 rounded-2xl transition-all"
            >
              <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" className="w-6 h-6" alt="WA" />
              Consultar por WhatsApp
            </a>
            
            {product.videoUrl && (
              <a 
                href={product.videoUrl} 
                target="_blank"
                className="flex items-center justify-center gap-2 w-full text-zinc-400 hover:text-red-500 transition-colors text-sm py-2"
              >
                Ver Video Review
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
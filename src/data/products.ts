export type ProductTier = 'Uso Básico' | 'Redes y Edición' | 'Pro / Gamer';

import { formatPriceARS } from "./config";

export type Product = {
  cat: string;
  tier?: ProductTier; // Nuevo campo
  name: string;
  specs: string[];
  badge: string;
  badgeColor: string;
  img: string; 
  images?: string[];
  priceUSD: number; // Cambiamos price: string por priceUSD: number
  whatsapp: string;
  videoUrl?: string;
};

export const products: Product[] = [
  {
    cat: "Celulares",
    tier: "Uso Básico",
    name: "Xiaomi Redmi Note 13",
    specs: ["8GB RAM", "256GB almacenamiento", "6.67\" AMOLED 120Hz", "Cámara 108MP", "Batería 5000mAh"],
    badge: "Disponible",
    badgeColor: "bg-green-600",
    img: "/imagen/products/xiaomi-note-13-8gb256gb/redmi-note-13-1.jpg",
    images: [
        "/imagen/products/xiaomi-note-13-8gb256gb/redmi-note-13-1.jpg", // Incluida aquí también
        "/imagen/products/xiaomi-note-13-8gb256gb/redmi-note-13-2.jpg",
        "/imagen/products/xiaomi-note-13-8gb256gb/redmi-note-13-3.jpg",
        "/imagen/products/xiaomi-note-13-8gb256gb/redmi-note-13-4.jpg",
    ],
    priceUSD: 425, //
    whatsapp: "Hola, consulto por el Xiaomi Redmi Note 13 8GB/256GB",
    videoUrl: "https://www.youtube.com/watch?v=1VUO6hRTfJ8", // Ejemplo: Video oficial
  },

  {
    cat: "Celulares",
    tier: "Uso Básico",
    name: "Xiaomi Redmi 14C",
    specs: ["8GB RAM", "128GB almacenamiento", "6.88\" AMOLED 120Hz", "Cámara Principal 50MP","Cámara frontal 13MP", "Batería 5160mAh"],
    badge: "Económico",
    badgeColor: "bg-blue-600",
    img: "/imagen/products/xiaomi-redmi14c/redmi14c-1.png",
    images: [
        "/imagen/products/xiaomi-redmi14c/redmi14c-1.png", // Incluida aquí también
        "/imagen/products/xiaomi-redmi14c/redmi14c-2.png",
        "/imagen/products/xiaomi-redmi14c/redmi14c-3.png",
        "/imagen/products/xiaomi-redmi14c/redmi14c-4.png",
    ],
    priceUSD: 110, // 
    whatsapp: "Consulto por el Redmi 14C 128GB",
    videoUrl: "https://www.youtube.com/watch?v=iBRBAKwhjCk",
  },
  {
    cat: "Celulares",
    tier: "Uso Básico",
    name: "Samsung Galaxy A16 5G",
    specs: ["4GB RAM", "Conectividad 5G", "128GB almacenamiento", "6.7\" Pantalla AMOLED", "Cámara Principal 50MP", "Cámara frontal 13MP", "Batería 5000mAh"],
    badge: "Empresas",
    badgeColor: "bg-zinc-700",
    img: "/imagen/products/samsung-a165g/a16-5g-1.jpg",
    images: [
        "/imagen/products/samsung-a165g/a16-5g-1.jpg", // Incluida aquí también
        "/imagen/products/samsung-a165g/a16-5g-2.jpg",
        "/imagen/products/samsung-a165g/a16-5g-3.jpg",
    ],
    priceUSD: 160, // [cite: 96]
    whatsapp: "Consulto por el Samsung A16 5G",
  },
  {
    cat: "Celulares",
    tier: "Redes y Edición",
    name: "TCL 40 NXTPAPER",
    specs: ["8GB RAM", "Pantalla tipo papel", "256GB almacenamiento", "6.78\" Pantalla tipo papel", "Cámara Principal 50MP", "Cámara frontal 32MP", "Batería 5010mAh"],
    badge: "Recomendado Tech",
    badgeColor: "bg-green-500",
    img: "/imagen/products/tcl40-nxtpaper/nxtpaper-1.webp",
    images: [
        "/imagen/products/tcl40-nxtpaper/nxtpaper-1.webp", // Incluida aquí también
        "/imagen/products/tcl40-nxtpaper/nxtpaper-2.webp",
        "/imagen/products/tcl40-nxtpaper/nxtpaper-3.webp",
    ],
    priceUSD: 140, // [cite: 147]
    whatsapp: "Consulto por el TCL 40 NXTPAPER",
  },
  {
    cat: "Celulares",
    tier: "Uso Básico",
    name: "Samsung Galaxy A24",
    specs: [
      "4GB RAM",
      "128GB almacenamiento", 
      "6.5\" Pantalla Super AMOLED",
      "Cámara con OIS 50MP",
      "Cámara frontal 13MP", 
      "Batería 5000mAh",
    ],
    badge: "Confiable",
    badgeColor: "bg-blue-800",
    img: "/imagen/products/samsung-a24/a24-1.webp",
    images: [
        "/imagen/products/samsung-a24/a24-1.webp", // Incluida aquí también
        "/imagen/products/samsung-a24/a24-2.webp",
        "/imagen/products/samsung-a24/a24-3.webp",
        "/imagen/products/samsung-a24/a24-4.webp",
    ],  
    priceUSD: 160, // Precio base según catálogo [cite: 117]
    whatsapp: "Hola VillTech, consulto por el Samsung A24 ($160 USD)",
  },
  {
    cat: "Celulares",
    tier: "Redes y Edición",
    name: "Xiaomi Redmi 15C (High Edition)",
    specs: [
      "16GB RAM (Max)", 
      "256GB almacenamiento", 
      "Ideal para múltiples Apps", 
      "6.9\" Pantalla FullHD",
      "Cámara Principal 50MP",
      "Cámara frontal 8MP",
      "Batería 5000mAh",
    ],
    badge: "Potencia RAM",
    badgeColor: "bg-purple-600",
    img: "/imagen/products/xiaomi-redmi15c/redmi-15c-1.webp",
    images: [
        "/imagen/products/xiaomi-redmi15c/redmi-15c-1.webp", // Incluida aquí también
        "/imagen/products/xiaomi-redmi15c/redmi-15c-2.webp",
        "/imagen/products/xiaomi-redmi15c/redmi-15c-3.webp",
    ],  
    priceUSD: 148, // Precio base según catálogo [cite: 80]
    whatsapp: "Hola VillTech, consulto por el Redmi 15C de 256GB ($148 USD)",
  },

  // Archivo: src/data/products.ts

  // --- NOTEBOOKS: USO BÁSICO ---
  {
    cat: "Notebooks",
    tier: "Uso Básico",
    name: "ASUS Vivobook X1404V",
    specs: ["Intel i3-1315U (6 núcleos)", "12GB RAM", "256GB SSD", "14” Full HD", "Teclado Numérico en TouchPad"],
    badge: "Ultraslim 1KG",
    badgeColor: "bg-blue-600",
    img: "/imagen/products/notebook/asus/asusVivoBook1404/asusVivoBook-x1404-1.webp",
    images: [
        "/imagen/products/notebook/asus/asusVivoBook1404/asusVivoBook-x1404-2.webp", // Incluida aquí también
        "/imagen/products/notebook/asus/asusVivoBook1404/asusVivoBook-x1404-3.webp",
        "/imagen/products/notebook/asus/asusVivoBook1404/asusVivoBook-x1404-4.webp",
    ],
    priceUSD: 495,
    whatsapp: "Consulto por la ASUS Vivobook X1404V ($495 USD)",
  },
  {
    cat: "Notebooks",
    tier: "Uso Básico",
    name: "ASUS Vivobook E1504G",
    specs: ["Intel i3-N305 (8 núcleos)", "8GB RAM", "128GB UFS", "15.6″ FHD", "Windows 11"],
    badge: "Eficiencia",
    badgeColor: "bg-zinc-700",
    img: "/imagen/products//notebook/asus/asusVivoBook1504g/vivoBook1504g-1.webp",
    images: [
        "/imagen/products//notebook/asus/asusVivoBook1504g/vivoBook1504g-2.webp", // Incluida aquí también
        "/imagen/products//notebook/asus/asusVivoBook1504g/vivoBook1504g-3.webp",
        "/imagen/products//notebook/asus/asusVivoBook1504g/vivoBook1504g-4.webp",
    ],
    priceUSD: 450, // Precio estimado basado en gama (puedes ajustarlo)
    whatsapp: "Consulto por la ASUS Vivobook E1504G",
  },
  {
    cat: "Notebooks",
    tier: "Uso Básico",
    name: "Lenovo IdeaPad 1 15AMN7",
    specs: ["AMD Ryzen 5 7200U", "8GB RAM DDR5", "256GB SSD", "15.6″ FHD", "Radeon™ Graphics"],
    badge: "Ryzen 5",
    badgeColor: "bg-orange-600",
    img: "/imagen/products/notebook/asus/lenovoIdeapad1-15amn7/ideapad1-15amn7-1.webp",
    images: [
        "/imagen/products/notebook/asus/lenovoIdeapad1-15amn7/ideapad1-15amn7-1.webp", // Incluida aquí también
        "/imagen/products/notebook/asus/lenovoIdeapad1-15amn7/ideapad1-15amn7-2.webp",
        "/imagen/products/notebook/asus/lenovoIdeapad1-15amn7/ideapad1-15amn7-3.webp",
    ],
    priceUSD: 550,
    whatsapp: "Consulto por la Lenovo IdeaPad 1 Ryzen 5 ($550 USD)",
  },

  // --- NOTEBOOKS: REDES Y EDICIÓN (Equipos de Empresa/Productividad) ---
  {
    cat: "Notebooks",
    tier: "Redes y Edición",
    name: "Dell Inspiron 3530 Touch",
    specs: ["Intel i5-1334U (10 núcleos)", "16GB RAM", "512GB SSD", "15.6\" FHD Touch", "Ideal Multitarea"],
    badge: "Pantalla Touch",
    badgeColor: "bg-purple-600",
    img: "/imagen/products/notebook/asus/dellInspiron-3530-1/inspiron3530-1.webp",
    images: [
        "/imagen/products/notebook/asus/dellInspiron-3530-1/inspiron3530-1.webp", // Incluida aquí también
        "/imagen/products/notebook/asus/dellInspiron-3530-1/inspiron3530-2.webp",
        "/imagen/products/notebook/asus/dellInspiron-3530-1/inspiron3530-3.webp",
    ],
    priceUSD: 750,
    whatsapp: "Consulto por la Dell Inspiron 3530 Touch ($750 USD)",
  },
  {
    cat: "Notebooks",
    tier: "Redes y Edición",
    name: "Lenovo IdeaPad 1 15IRU7",
    specs: ["Intel i5-1335U", "16GB RAM", "512GB SSD", "15.6\" FHD Touch", "Windows 11 Pro Ready"],
    badge: "Productividad",
    badgeColor: "bg-indigo-600",
    img: "/imagen/products/notebook/asus/lenovoIdeapad1-15iru7/ideapad15iru7-1.webp",
    images: [
        "/imagen/products/notebook/asus/lenovoIdeapad1-15iru7/ideapad15iru7-1.webp", // Incluida aquí también
        "/imagen/products/notebook/asus/lenovoIdeapad1-15iru7/ideapad15iru7-2.webp",
        "/imagen/products/notebook/asus/lenovoIdeapad1-15iru7/ideapad15iru7-3.webp",
        "/imagen/products/notebook/asus/lenovoIdeapad1-15iru7/ideapad15iru7-4.webp",
    ],
    priceUSD: 785,
    whatsapp: "Consulto por la Lenovo IdeaPad 1 i5 ($785 USD)",
  },
  {
    cat: "Notebooks",
    tier: "Redes y Edición",
    name: "ASUS Vivobook X1504VA",
    specs: ["Intel Core Ultra 5 120U", "16GB RAM", "512GB SSD", "Teclado Español", "Procesador de última gen"],
    badge: "Core Ultra",
    badgeColor: "bg-green-600",
    img: "/imagen/products/notebook/asus/asusVivoBook-x1504va/vivobook-x1504va-1.webp",
    images: [
        "/imagen/products/notebook/asus/asusVivoBook-x1504va/vivobook-x1504va-1.webp", // Incluida aquí también
        "/imagen/products/notebook/asus/asusVivoBook-x1504va/vivobook-x1504va-2.webp",
        "/imagen/products/notebook/asus/asusVivoBook-x1504va/vivobook-x1504va-3.webp",
        "/imagen/products/notebook/asus/asusVivoBook-x1504va/vivobook-x1504va-4.webp",
    ],
    priceUSD: 785,
    whatsapp: "Consulto por la ASUS Vivobook Core Ultra 5 ($785 USD)",
  },

  // --- NOTEBOOKS: PRO / GAMER ---
  {
    cat: "Notebooks",
    tier: "Pro / Gamer",
    name: "MSI Thin RTX 4060",
    specs: ["Intel i5-13420H", "16GB RAM DDR5", "512GB SSD", "RTX 4060 (8GB GDDR6)", "Teclado Retroiluminado"],
    badge: "RTX 4060",
    badgeColor: "bg-red-600",
    img: "/imagen/products/notebook/asus/msiThin/msi-thin-1.webp",
    images: [
        "/imagen/products/notebook/asus/msiThin/msi-thin-1.webp", // Incluida aquí también
        "/imagen/products/notebook/asus/msiThin/msi-thin-2.webp",
        "/imagen/products/notebook/asus/msiThin/msi-thin-3.webp",
    ],
    priceUSD: 1175,
    whatsapp: "Consulto por la MSI Thin RTX 4060 ($1175 USD)",
  },
  {
    cat: "Notebooks",
    tier: "Pro / Gamer",
    name: "Lenovo LOQ RTX 4050",
    specs: ["Ryzen 5 7235HS", "20GB RAM DDR5 5600MHz", "512GB SSD", "15.6\" 144Hz", "RTX 4050 (6GB)"],
    badge: "20GB RAM",
    badgeColor: "bg-cyan-600",
    img: "/imagen/products/notebook/asus/lenovoLog/lenovoLoq-1.webp",
    images: [
        "/imagen/products/notebook/asus/lenovoLog/lenovoLoq-1.webp", // Incluida aquí también
        "/imagen/products/notebook/asus/lenovoLog/lenovoLoq-2.webp",
        "/imagen/products/notebook/asus/lenovoLog/lenovoLoq-3.webp",
        "/imagen/products/notebook/asus/lenovoLog/lenovoLoq-4.webp",
    ],
    priceUSD: 1070,
    whatsapp: "Consulto por la Lenovo LOQ ($1070 USD)",
  },
  {
    cat: "Notebooks",
    tier: "Pro / Gamer",
    name: "Lenovo Legion 7 OLED",
    specs: ["Core Ultra 9 275HX (24 núcleos)", "32GB RAM DDR5", "2TB SSD", "16\" 2.5K OLED 240Hz", "RTX 5070 (8GB)"],
    badge: "TOP PERFORMANCE",
    badgeColor: "bg-yellow-500",
    img: "/imagen/products/notebook/asus/lenogoLegion7/lenovoLegion7-1.webp",
    images: [
        "/imagen/products/notebook/asus/lenogoLegion7/lenovoLegion7-1.webp", // Incluida aquí también
        "/imagen/products/notebook/asus/lenogoLegion7/lenovoLegion7-2.webp",
        "/imagen/products/notebook/asus/lenogoLegion7/lenovoLegion7-3.webp",
        "/imagen/products/notebook/asus/lenogoLegion7/lenovoLegion7-4.webp",
    ],
    priceUSD: 2635,
    whatsapp: "Consulto por la Lenovo Legion 7 RTX 5070 ($2635 USD)",
  }
];
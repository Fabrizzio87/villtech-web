// Archivo: src/data/config.ts

export const BUSINESS_CONFIG = {
  cotizacionDolar: 1405, 
  margenGeneral: 1.30,   // +30%
  margenNotebooks: 1.10,    // +10% para notebooks
  topeGananciaNotebooks: 150000, // Tope de ganancia en pesos
};

/**
 * Función para formatear el precio a ARS con redondeo a la centena
 */
export const formatPriceARS = (priceUSD: number, category: string): string => {
  const cotizacion = BUSINESS_CONFIG.cotizacionDolar;
  const costoPesos = priceUSD * cotizacion;
  let precioFinal: number;
  const categoriaLimpia = category.trim().toLowerCase();

  if (categoriaLimpia === "notebooks") {
    const gananciaCalculada = costoPesos * 0.10;
    const gananciaReal = Math.min(gananciaCalculada, BUSINESS_CONFIG.topeGananciaNotebooks);
    precioFinal = costoPesos + gananciaReal;
  } else {
    precioFinal = costoPesos * BUSINESS_CONFIG.margenGeneral;
  }

  if (category === "Notebooks") {
    // Calculamos la ganancia del 10%
    const gananciaCalculada = costoPesos * 0.10;
    
    // Aplicamos el tope: si el 10% supera los 150k, usamos 150k
    const gananciaReal = Math.min(gananciaCalculada, BUSINESS_CONFIG.topeGananciaNotebooks);
    
    precioFinal = costoPesos + gananciaReal;
  } else {
    // Para el resto (Celulares, etc.), mantenemos el +30%
    precioFinal = costoPesos * BUSINESS_CONFIG.margenGeneral;
  }

  // Redondeo a la centena (la lógica que ya tenías)
  const roundedPrice = Math.round(precioFinal / 100) * 100;

  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(roundedPrice);
};
// Hoy como 'AAAA-MM-DD' en hora local
export const hoyISO = () => new Date().toLocaleDateString('sv-SE');

// Manana como 'AAAA-MM-DD' en hora local (la primera fecha de salida posible de una preventa)
export const mananaISO = () => {
    const manana = new Date();
    manana.setDate(manana.getDate() + 1);
    return manana.toLocaleDateString('sv-SE');
};

// La ubicacion se guarda como { zona: 'Pasillo A', estante: '3' }. El formulario pide solo la letra o numero del pasillo.
// 'Pasillo A' -> 'A'. Si no hay zona devuelve ''.
export const pasilloDeZona = (zona) => (zona ?? '').replace(/^Pasillo\s*/i, '');

// 'A' -> 'Pasillo A'. Si esta vacio devuelve null.
export const zonaDePasillo = (pasillo) => (pasillo?.trim() ? `Pasillo ${pasillo.trim()}` : null);

import { useState } from "react"
import { useLocation } from "react-router"
import Toast from "../components/molecules/toast/Toast"

// Maneja el aviso (Toast) de una pantalla. Devuelve { mostrarAviso, avisoToast }:
// - mostrarAviso(tipo, mensaje): muestra un aviso nuevo. `tipo` es 'success' | 'error' | ... (el de Toast).
//   Si ya habia uno en pantalla se reemplaza y el tiempo vuelve a empezar.
// - avisoToast: el Toast ya armado (o null si no hay aviso). Quien lo usa solo tiene que dibujarlo: {avisoToast}
// Si se llega desde otra pantalla con `navigate(ruta, { state: { aviso: 'texto' } })` (por ejemplo, al volver de
// guardar un formulario), arranca mostrando ese texto como aviso de exito.
export function useAviso () {
    const { state } = useLocation();
    // { id, tipo, mensaje } del Toast que se esta mostrando, o null
    const [aviso, setAviso] = useState(() => (state?.aviso ? { id: 'desde-ruta', tipo: 'success', mensaje: state.aviso } : null));

    // El id nuevo reinicia el Toast aunque el mensaje sea el mismo
    const mostrarAviso = (tipo, mensaje) => setAviso({ id: Date.now(), tipo, mensaje });

    const avisoToast = aviso ? <Toast key={aviso.id} tipo={aviso.tipo} mensaje={aviso.mensaje} onCerrar={() => setAviso(null)} /> : null;

    return { mostrarAviso, avisoToast };
}

import { Link } from 'react-router'
export default function NotFound() { return <main className="public-container pv-page"><h1>Página no encontrada</h1><p>La dirección no existe.</p><Link to="/">Volver al inicio</Link></main> }
export function EnConstruccion() { return <main className="public-container pv-page"><h1>Sección en construcción</h1><p>Esta sección estará disponible próximamente.</p><Link to="/">Volver al inicio</Link></main> }

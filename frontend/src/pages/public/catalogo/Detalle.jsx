import { RUTAS } from "../../../app/router/rutas";
import { useState } from "react";
import { useCarrito } from "../../../features/Carrito/useCarrito";
import { Button, Books } from "../../../shared/components/public/PublicWidgets";
import { Lines, Placeholder } from "../../../shared/components/public/PublicVisual";
export default function Detalle() {
  const { agregar } = useCarrito();
  const [cantidad, setCantidad] = useState(1);
  return (
    <div className="public-container pv-page">
      <p className="pv-crumb">Inicio / Catálogo / Novela / Título del libro</p>
      <div className="pv-detail">
        <div>
          <Placeholder className="pv-detail-cover" label="Portada" />
          <div className="pv-thumbs">
            <Placeholder />
            <Placeholder />
            <Placeholder />
          </div>
        </div>
        <div>
          <h1>Título del libro</h1>
          <p>por Autor/a · Editorial [EDITORIAL] · ISBN [ISBN]</p>
          <h2>
            $ ── <del>$ ──</del>
          </h2>
          <p>En stock · Quedan [N] ejemplares</p>
          <div className="pv-quantity">
            Cantidad{" "}
            <button onClick={() => setCantidad(Math.max(1, cantidad - 1))}>
              −
            </button>
            <span>{cantidad}</span>
            <button onClick={() => setCantidad(cantidad + 1)}>+</button>
          </div>
          <div className="pv-actions">
            <Button onClick={() => agregar(cantidad)}>Agregar al carrito</Button>
            <Button href={RUTAS.listas} secondary>
              Agregar a lista de deseos
            </Button>
          </div>
          <div className="pv-box">
            <strong>Preventa · salida estimada: [FECHA]</strong>
            <p>Reservá tu ejemplar</p>
            <Button onClick={() => agregar(cantidad)}>Reservar ejemplar</Button>
          </div>
          <div className="pv-box">
            Retiro en el local: [DISPONIBILIDAD]
            <br />
            Envío a domicilio: [COSTO Y PLAZO]
            <br />
            Medios de pago: [MEDIOS]
          </div>
        </div>
      </div>
      <div className="pv-detail-info">
        <nav>Sinopsis Ficha técnica Envíos y devoluciones</nav>
        <h2>Sinopsis</h2>
        <Lines />
        <Lines />
        <h2>Ficha técnica</h2>
        <table>
          <tbody>
            {[
              "Autor",
              "Editorial",
              "Fecha de publicación",
              "Páginas",
              "Idioma",
              "ISBN",
            ].map((x) => (
              <tr key={x}>
                <th>{x}</th>
                <td>[{x.toUpperCase()}]</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2>Más del mismo autor</h2>
        <Books />
      </div>
    </div>
  );
}

import { useParams, generatePath } from "react-router";
import { RUTAS } from "../../../app/router/rutas";
import { Button } from "../../../shared/components/public/PublicWidgets";
import { Placeholder } from "../../../shared/components/public/PublicVisual";

const ETAPAS = ["Recibido", "En preparación", "Listo / enviado", "Entregado"];
const PRODUCTOS = ["Título del libro", "Título del libro", "Título del libro"];

export default function SeguimientoPedido() {
  const { id } = useParams();
  return (
    <div className="public-container pv-page">
      <p className="pv-crumb">Inicio / Mi cuenta / Pedido de ejemplo #{id}</p>
      <h1>
        Pedido de ejemplo #{id} <small>Realizado el [FECHA]</small>
      </h1>

      <p>Vista de demostración: los datos de este pedido son de ejemplo.</p>
      <section className="pv-box">
        <h2>Seguimiento</h2>
        <ol className="pv-timeline">
          {ETAPAS.map((etapa, i) => (
            <li
              className={i < 2 ? "hecho" : i === 2 ? "actual" : ""}
              key={etapa}
            >
              <span className="pv-timeline-dot">{i < 2 ? "✓" : i + 1}</span>
              <strong>{etapa}</strong>
            </li>
          ))}
        </ol>
        <p className="public-muted">Última actualización: [FECHA Y HORA]</p>
      </section>

      <div className="pv-order-layout">
        <section>
          <h2>Productos</h2>
          {PRODUCTOS.map((titulo, i) => (
            <div className="pv-box pv-cart-item" key={i}>
              <Placeholder />
              <div>
                <strong>{titulo}</strong>
                <p>Autor/a</p>
              </div>
              <span className="pv-right">$ ──</span>
            </div>
          ))}
        </section>

        <aside>
          <h2>Resumen</h2>
          <div className="pv-box">
            <p>
              Subtotal <span className="pv-right">$ ──</span>
            </p>
            <p>
              Descuento <span className="pv-right">-$ ──</span>
            </p>
            <p>
              Envío <span className="pv-right">$ ──</span>
            </p>
            <hr />
            <strong>
              Total <span className="pv-right">$ ──</span>
            </strong>
          </div>
          <div className="pv-box">
            <h3>Entrega</h3>
            <p>Retiro en el local</p>
            <p className="public-muted">[DIRECCIÓN DEL LOCAL] · [HORARIO]</p>
          </div>
          <div className="pv-box">
            <h3>Pago</h3>
            <p>[MÉTODO DE PAGO]</p>
          </div>
        </aside>
      </div>

      <div className="pv-actions">
        <Button href={RUTAS.cuenta} secondary>
          Volver a mis pedidos
        </Button>
        <Button href={generatePath(RUTAS.solicitud, { id })}>
          Consultar o reclamar por este pedido
        </Button>
      </div>
    </div>
  );
}

import { RUTAS } from "../../../app/router/rutas";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useCarrito } from "../../../features/Carrito/useCarrito";
import { Link } from "react-router";
import { Button, Books, Field, Empty, Steps } from "../../../shared/components/public/PublicWidgets";
import { Placeholder } from "../../../shared/components/public/PublicVisual";
export function Cart() {
  const { cantidad: count, actualizar: change } = useCarrito();
  const [checkout, setCheckout] = useState(false);
  const navigate = useNavigate();
  return (
    <div className="public-container pv-page">
      <p className="pv-crumb">Inicio / Carrito</p>
      <Steps active={checkout ? 2 : 1} />
      {count === 0 ? (
        <>
          <Empty
            title="Tu carrito está vacío"
            text="Todavía no agregaste libros. Explorá el catálogo o revisá tu lista de deseos."
            action="Explorar el catálogo"
            href={RUTAS.catalogo}
          />
          <h2>Más vendidos</h2>
          <Books />
        </>
      ) : (
        <>
          <h1>
            {checkout ? "Paso 2 · Datos, entrega y pago" : "Paso 1 · Carrito"}
          </h1>
          <div className="pv-cart-layout">
            <div>
              {checkout ? (
                <form
                  id="checkout"
                  onSubmit={(e) => {
                    e.preventDefault();
                    change(0);
                    navigate(RUTAS.confirmacion);
                  }}
                >
                  <div className="pv-box">
                    <h3>Datos de contacto</h3>
                    <div className="pv-row">
                      <Field label="Nombre" required />
                      <Field label="Apellido" required />
                      <Field label="Email" type="email" required />
                      <Field label="Teléfono" />
                    </div>
                  </div>
                  <div className="pv-box">
                    <h3>Entrega</h3>
                    <label>
                      <input type="radio" name="entrega" defaultChecked />{" "}
                      Retiro en el local
                    </label>
                    <br />
                    <label>
                      <input type="radio" name="entrega" /> Envío a domicilio
                    </label>
                    <Field label="Dirección" />
                    <div className="pv-row">
                      <Field label="Ciudad" />
                      <Field label="Código postal" />
                    </div>
                  </div>
                  <div className="pv-box">
                    <h3>Pago</h3>
                    {[
                      "Tarjeta de crédito o débito",
                      "Transferencia bancaria",
                      "Efectivo al retirar",
                    ].map((p, i) => (
                      <div key={p}>
                        <label>
                          <input
                            type="radio"
                            name="pago"
                            defaultChecked={i === 0}
                          />{" "}
                          {p}
                        </label>
                      </div>
                    ))}
                  </div>
                </form>
              ) : (
                <>
                  <div className="pv-box pv-cart-item">
                    <Placeholder />
                    <div>
                      <strong>Título del libro</strong>
                      <p>
                        Autor/a
                        <br />$ ──
                      </p>
                    </div>
                    <div className="pv-quantity">
                      <button onClick={() => change(count - 1)}>−</button>
                      <span>{count}</span>
                      <button onClick={() => change(count + 1)}>+</button>
                    </div>
                    <button onClick={() => change(0)}>Quitar</button>
                  </div>
                  <Field label="Código de descuento" placeholder="[CÓDIGO]" />
                </>
              )}
            </div>
            <aside className="pv-box">
              <h3>Resumen</h3>
              <p>
                Subtotal <span className="pv-right">$ ──</span>
              </p>
              <p>
                Descuento <span className="pv-right">$ ──</span>
              </p>
              <p>
                Entrega <span className="pv-right">A definir</span>
              </p>
              <hr />
              <strong>
                Total <span className="pv-right">$ ──</span>
              </strong>
              <div className="pv-actions">
                {checkout ? (
                  <Button type="submit" form="checkout">
                    Ver confirmación de ejemplo
                  </Button>
                ) : (
                  <Button onClick={() => setCheckout(true)}>
                    Finalizar compra
                  </Button>
                )}
                <Link to={RUTAS.catalogo}>Seguir comprando</Link>
              </div>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
export function Confirmacion() {
  return (
    <div className="public-container pv-page">
      <Steps active={4} />
      <div className="pv-empty">
        <div className="pv-check">✓</div>
        <h1>Confirmación de ejemplo</h1>
        <p>
          Vista de demostración: no se registró ningún pedido ni se realizó un pago.
        </p>
        <div className="pv-box">
          <strong>Resumen del pedido</strong>
          <p>Título del libro $ ──</p>
          <strong>Total $ ──</strong>
        </div>
        <Button href={RUTAS.pedidoEjemplo}>Ver mi pedido</Button>{" "}
        <Button href={RUTAS.catalogo} secondary>
          Seguir comprando
        </Button>
      </div>
    </div>
  );
}

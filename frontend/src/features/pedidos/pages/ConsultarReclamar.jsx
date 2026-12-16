import { useState } from "react";
import { useParams, generatePath } from "react-router";
import { RUTAS } from "../../../app/router/rutas";
import { Button } from "../../../shared/components/public/PublicWidgets";

const TIPOS = ["Consulta", "Reclamo", "Devolución"];
const PRODUCTOS = ["Título del libro (x1)", "Título del libro (x1)", "Título del libro (x1)"];

export default function ConsultarReclamar() {
  const { id } = useParams();
  const [tipo, setTipo] = useState("Consulta");
  const [enviado, setEnviado] = useState(false);

  return (
    <div className="public-container pv-page">
      <p className="pv-crumb">
        Inicio / Mi cuenta / Pedido de ejemplo #{id} / Consultar o reclamar
      </p>
      <h1>Consultar o reclamar por un pedido</h1>

      <div className="pv-request-layout">
        <section className="pv-box">
          <h2>Tu solicitud</h2>
          {enviado && (
            <div className="pv-aviso" role="status">
              Demostración: no se envió ninguna solicitud.
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setEnviado(true);
            }}
          >
            <fieldset className="pv-fieldset">
              <legend>Tipo de solicitud</legend>
              {TIPOS.map((opcion) => (
                <label key={opcion}>
                  <input
                    type="radio"
                    name="tipo"
                    value={opcion}
                    checked={tipo === opcion}
                    onChange={() => setTipo(opcion)}
                  />{" "}
                  {opcion}
                </label>
              ))}
            </fieldset>

            <fieldset className="pv-fieldset">
              <legend>Productos involucrados</legend>
              {PRODUCTOS.map((producto, i) => (
                <label key={i}>
                  <input type="checkbox" defaultChecked={i === 0} /> {producto}
                </label>
              ))}
            </fieldset>

            <label className="pv-field">
              Motivo
              <select defaultValue="">
                <option value="" disabled>
                  Elegí un motivo
                </option>
                <option>Producto dañado</option>
                <option>Producto incorrecto</option>
                <option>No llegó el pedido</option>
                <option>Otro</option>
              </select>
            </label>

            <label className="pv-field">
              Mensaje
              <textarea rows={4} placeholder="Contanos qué pasó" />
            </label>

            <label className="pv-field">
              Adjuntar fotos (opcional)
              <input type="file" accept="image/*" />
            </label>

            <div className="pv-actions">
              <Button type="submit">Enviar solicitud</Button>
              <Button href={generatePath(RUTAS.pedido, { id })} secondary>
                Cancelar
              </Button>
            </div>
          </form>
        </section>

        <aside>
          <div className="pv-box">
            <h2>Cómo funciona</h2>
            <ol className="pv-numbered">
              <li>Enviás tu solicitud.</li>
              <li>La librería la revisa y te responde por email.</li>
              <li>Seguís el estado desde Mi cuenta.</li>
            </ol>
            <a href={RUTAS.ayuda}>Ver política de cambios y devoluciones</a>
          </div>
          <div className="pv-box">
            <h2>Mis solicitudes</h2>
            <p>
              <strong>#── · Reclamo</strong>
              <br />
              <span className="public-muted">En revisión</span>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

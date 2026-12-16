import { useState } from "react";
import { RUTAS } from "../../../app/router/rutas";
import { Button, Field } from "../../../shared/components/public/PublicWidgets";
import { Placeholder } from "../../../shared/components/public/PublicVisual";

const HORARIOS = [
  ["Lunes a viernes", "[HORARIO]"],
  ["Sábados", "[HORARIO]"],
  ["Domingos", "[HORARIO]"],
];
const PREGUNTAS = [
  "¿Cómo hago un pedido?",
  "¿Qué medios de pago aceptan?",
  "¿Puedo retirar en el local?",
  "¿Cómo reservo un libro en preventa?",
  "¿Cómo hago un cambio o una devolución?",
  "¿Cómo sigo mi pedido?",
];

export default function Contacto() {
  const [enviado, setEnviado] = useState(false);
  return (
    <div className="public-container pv-page">
      <p className="pv-crumb">Inicio / Contacto</p>
      <h1>Contacto</h1>

      <div className="pv-contact-layout">
        <section className="pv-box">
          <h2>Escribinos</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setEnviado(true);
            }}
          >
            <div className="pv-row">
              <Field label="Nombre" required />
              <Field label="Email" type="email" required />
            </div>
            <label className="pv-field">
              Asunto
              <select defaultValue="Consulta general">
                <option>Consulta general</option>
                <option>Pedidos y envíos</option>
                <option>Cambios y devoluciones</option>
              </select>
            </label>
            <label className="pv-field">
              Mensaje
              <textarea rows={5} required />
            </label>
            {enviado && <p role="status">Demostración: no se envió ningún mensaje.</p>}
            <Button type="submit">Enviar mensaje</Button>
          </form>
        </section>

        <aside>
          <div className="pv-box">
            <h2>Nuestro local</h2>
            <p>[DIRECCIÓN DEL LOCAL]</p>
            <p className="public-muted">[TELÉFONO] · [EMAIL]</p>
            <table className="pv-info-table">
              <thead>
                <tr>
                  <th>Día</th>
                  <th>Horario</th>
                </tr>
              </thead>
              <tbody>
                {HORARIOS.map(([dia, horario]) => (
                  <tr key={dia}>
                    <td>{dia}</td>
                    <td>{horario}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pv-box">
            <h2>Mapa</h2>
            <Placeholder className="pv-map" label="Mapa del local" />
          </div>
        </aside>
      </div>

      <section className="pv-faq">
        <h2>Preguntas frecuentes</h2>
        {PREGUNTAS.map((pregunta) => (
          <details key={pregunta}>
            <summary>{pregunta}</summary>
            <p>
              Esta respuesta es de ejemplo. Para consultas concretas, escribinos
              con el formulario o mirá la sección de{" "}
              <a href={RUTAS.ayuda}>ayuda</a>.
            </p>
          </details>
        ))}
      </section>
    </div>
  );
}

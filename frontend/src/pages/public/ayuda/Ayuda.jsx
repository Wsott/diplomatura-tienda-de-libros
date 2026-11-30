import { RUTAS } from "../../../app/router/rutas";
import { Button } from "../../../shared/components/public/PublicWidgets";

export default function Ayuda() {
  return (
    <div className="public-container pv-page">
      <p className="pv-crumb">Inicio / Ayuda</p>
      <h1>Ayuda</h1>

      <div className="pv-help-layout">
        <aside className="pv-box pv-help-menu">
          <strong>Temas de ayuda</strong>
          <a href="#envios">Envíos</a>
          <a href="#retiro">Retiro en el local</a>
          <a href="#cambios">Cambios y devoluciones</a>
        </aside>

        <div>
          <section className="pv-box" id="envios">
            <h2>Envíos</h2>
            <table className="pv-info-table">
              <thead>
                <tr>
                  <th>Zona</th>
                  <th>Plazo</th>
                  <th>Costo</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2].map((i) => (
                  <tr key={i}>
                    <td>[ZONA]</td>
                    <td>[PLAZO]</td>
                    <td>$ ──</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="pv-box" id="retiro">
            <h2>Retiro en el local</h2>
            <p>[DIRECCIÓN DEL LOCAL]</p>
            <p className="public-muted">[HORARIO DE ATENCIÓN]</p>
          </section>

          <section className="pv-box" id="cambios">
            <h2>Cambios y devoluciones</h2>
            <ol className="pv-steps-inline">
              <li>Iniciá la solicitud</li>
              <li>Enviá o traé el libro</li>
              <li>Recibí tu reembolso o cambio</li>
            </ol>
            <div className="pv-actions">
              <Button href={RUTAS.solicitudEjemplo}>Iniciar una solicitud</Button>
              <Button href={RUTAS.contacto} secondary>
                Contactarnos
              </Button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

import { useAuth } from '../../acceso/hooks/useAuth';
import Books from "../../catalogo/components/Books";
import { RUTAS } from "../../../app/router/rutas";
import { Link } from "react-router";
import { Button, Field } from "../../../shared/components/public/PublicWidgets";
const accountLinks = [
  ["Mis pedidos", RUTAS.cuenta],
  ["Listas de deseos", RUTAS.listas],
  ["Favoritos", RUTAS.listas],
  ["Reservas en preventa", RUTAS.cuenta],
  ["Mis datos", RUTAS.datos],
];
export default function Cuenta({ vista }) {
  const { usuario, salir } = useAuth();
  return (
    <div className="public-container pv-page">
      <p className="pv-crumb">
        Inicio / Mi cuenta{" "}
        {vista !== "cuenta" &&
          `/ ${vista === "datos" ? "Mis datos" : "Listas de deseos"}`}
      </p>
      <div className="pv-account">
        <aside className="pv-box">
          <strong>Hola, {usuario.nombre}</strong>
          <button onClick={salir}>Cerrar sesión</button>
          {accountLinks.map(([label, url]) => (
            <Link
              className={
                url ===
                (vista === "datos"
                  ? RUTAS.datos
                  : vista === "listas"
                    ? RUTAS.listas
                    : RUTAS.cuenta)
                  ? "active"
                  : ""
              }
              key={label}
              to={url}
            >
              {label}
            </Link>
          ))}
        </aside>
        <div>
          {vista === "datos" ? (
            <>
              <h1>Mis datos</h1>
              <form className="pv-box" onSubmit={(e) => e.preventDefault()}>
                <h3>Datos personales</h3>
                <div className="pv-row">
                  <Field label="Nombre" />
                  <Field label="Apellido" />
                  <Field label="Email" type="email" />
                  <Field label="Teléfono" />
                </div>
                <Button disabled>Guardar cambios</Button>
              </form>
              <div className="pv-box">
                <h3>Direcciones de envío</h3>
                <p>[Alias] [CALLE Y NÚMERO, CIUDAD, CÓDIGO POSTAL]</p>
                <Button secondary disabled>+ Agregar dirección</Button>
              </div>
              <form className="pv-box" onSubmit={(e) => e.preventDefault()}>
                <h3>Cambiar contraseña</h3>
                <Field label="Contraseña actual" type="password" />
                <div className="pv-row">
                  <Field label="Nueva contraseña" type="password" />
                  <Field label="Repetí contraseña" type="password" />
                </div>
                <Button secondary disabled>Actualizar contraseña</Button>
              </form>
            </>
          ) : vista === "listas" ? (
            <>
              <h1>Listas de deseos</h1>
              <div className="pv-box">
                <h3>Mis listas</h3>
                <p>Favoritos Para regalar Pendientes de lectura</p>
                <Field label="Nueva lista" placeholder="Nombre de la lista" />
                <Button secondary disabled>Crear lista</Button>
              </div>
              <h2>Para regalar</h2>
              <Books count={6} />
            </>
          ) : (
            <>
              <h1>Mis pedidos</h1>
              <p>Los pedidos que aparecen a continuación son de ejemplo.</p>
              <div className="pv-box">
                <table>
                  <thead>
                    <tr>
                      <th>N° pedido</th>
                      <th>Fecha</th>
                      <th>Estado</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {["Pendiente", "En preparación", "Entregado"].map((x) => (
                      <tr key={x}>
                        <td>
                          <Link to={RUTAS.pedidoEjemplo}># ──</Link>
                        </td>
                        <td>[FECHA]</td>
                        <td>{x}</td>
                        <td>$ ──</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <h2>Lista de deseos</h2>
              <Books />
              <h2>Favoritos</h2>
              <Books />
              <h2>Reservas en preventa</h2>
              <div className="pv-box">Título del libro [FECHA] Reservado</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

import { RUTAS } from "../../../app/router/rutas";
import ButtonBase from "../atoms/button/Button";

export function Button({ children, href, secondary, ...props }) {
  return <ButtonBase url={href} variante={secondary ? "outline" : "solid"} clase={`public-button ${secondary ? "public-button-outline" : ""}`} {...props}>{children}</ButtonBase>;
}
export function Field({ label, type = "text", placeholder, required = false }) {
  return (
    <label className="pv-field">
      {label}
      <input type={type} placeholder={placeholder} required={required} />
    </label>
  );
}
export function Empty({ title, text, action, href }) {
  return (
    <div className="pv-empty">
      <div className="pv-empty-icon">♡</div>
      <h2>{title}</h2>
      <p>{text}</p>
      <Button href={href}>{action}</Button>{" "}
      <Button href={RUTAS.listas} secondary>
        Ver lista de deseos
      </Button>
    </div>
  );
}
export function Steps({ active = 1 }) {
  return (
    <div className="pv-checkout-steps">
      {["Carrito", "Datos y entrega", "Pago", "Confirmación"].map((x, i) => (
        <span className={active === i + 1 ? "active" : ""} key={x}>
          {i + 1} {x}
        </span>
      ))}
    </div>
  );
}

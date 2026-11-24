import { Link } from 'react-router';
import styles from './Button.module.css';

export default function Button ({children, variante = 'solid', type = 'button', url, anchoCompleto = false, pill = false, clase = '', ...rest}) {
    const estilo = styles[variante] 
    const clases = ['btn', estilo, anchoCompleto && 'w-100', pill && 'rounded-pill', clase].filter(Boolean).join(' ')
    if (url) return <Link className={clases} to={url}>{children}</Link>
    return <button type={type} className={clases} {...rest}>{children}</button>
}
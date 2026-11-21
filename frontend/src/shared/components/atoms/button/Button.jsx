import styles from './Button.module.css';

export default function Button ({children, variante = 'solid', url, anchoCompleto = false, pill = false, clase = ''}) {
    const estilo = styles[variante] 
    const clases = ['btn', estilo, anchoCompleto && 'w-100', pill && 'rounded-pill', clase].filter(Boolean).join(' ')
    if (url) return <a className={clases} href={url}>{children}</a>
    return <button className={clases}>{children}</button>
}
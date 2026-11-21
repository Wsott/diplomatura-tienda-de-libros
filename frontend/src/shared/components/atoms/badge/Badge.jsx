import styles from './Badge.module.css';

export default function Badge ({children, tipo, clase = ''}) {
    const tipoDeBadge = styles[tipo];
    const clases = ['badge', tipoDeBadge, clase].filter(Boolean).join(' ');
    
    return (
        <span className={clases}>{children}</span>
    )
}
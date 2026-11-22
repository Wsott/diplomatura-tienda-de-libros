export default function Text ({ children, as: Tag = 'p', secundario = false, negrita = false, pequenho = false, tachado = false, clase = '', ...rest}) {
    const clases = [secundario && 'text-secondary', negrita && 'fw-bold', pequenho && 'small', tachado && 'text-decoration-line-through', clase].filter(Boolean).join(' ');

    return (
        <Tag className={`mb-0 ${clases}`} {...rest}>{children}</Tag>
    )
}
export default function Heading ({grado = 2, tamanho, children, clase = '', ...rest}) {
    const Tag = `h${grado}`;
    
    return (
        <Tag className={`fw-bold ${tamanho ? `fs-${tamanho}` : ''} ${clase}`} {...rest}>{children}</Tag>
    )
}
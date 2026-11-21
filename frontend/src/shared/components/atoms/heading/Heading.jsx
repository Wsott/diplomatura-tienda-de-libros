export default function Heading ({grado = 2, tamanho, children, clase = ''}) {
    const Tag = `h${grado}`;
    
    return (
        <Tag className={`fw-bold ${tamanho ? `fs-${tamanho}` : ''} ${clase}`}>{children}</Tag>
    )
}
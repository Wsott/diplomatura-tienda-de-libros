export default function Logo ({ tamanho = 'md', imagen, texto, url}) {
    const px = (tamanho == 'md' ? 36 : 32);

    return (
        <a href={url} className="navbar-brand d-flex align-items-center gap-2 m-0">
            <img height={px} src={imagen} />
            <span className="fw-bold">{texto}</span>
        </a>
    )
}
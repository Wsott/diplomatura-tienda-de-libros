export default function Chip ({texto, onRemove = null}) {
    return (
        <span className="text-bg-light badge rounded-pill border d-inline-flex align-items-center gap-2 fw-normal">
            {texto}
            {onRemove && (
                <button type="button" className="btn-close" style={{ fontSize: 8 }} aria-label={`Quitar ${texto}`} onClick={onRemove} />
            )}
        </span>
    )
}
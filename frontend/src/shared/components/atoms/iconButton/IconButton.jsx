export default function IconButton ({icon, label, onClick = null, ...rest}) {
    return (
        <button type="button" className="btn btn-sm btn-outline-dark" aria-label={label} onClick={onClick} {...rest}>
            {icon}
        </button>
    )
}
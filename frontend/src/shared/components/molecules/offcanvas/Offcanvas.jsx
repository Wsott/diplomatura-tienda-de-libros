import Heading from "../../atoms/heading/Heading";
import IconButton from "../../atoms/iconButton/IconButton";

export default function OffCanvas ({id, titulo, children, lado, visibleDesde = 'lg'}) {
    return (
        <div className={`offcanvas-${visibleDesde} offcanvas-${lado}`} tabIndex="-1" id={id} aria-labelledby={`${id}-titulo`}>
            <div className="offcanvas-header border-bottom">
                <Heading id={`${id}-titulo`}>{titulo}</Heading>
                <IconButton icon="X" label="Cerrar" data-bs-dismiss="offcanvas" />
            </div>
            <div className="offcanvas-body">{children}</div>
        </div>
    )
}

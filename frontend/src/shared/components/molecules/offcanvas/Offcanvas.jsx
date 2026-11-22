import Heading from "../../atoms/heading/Heading";
import IconButton from "../../atoms/iconButton/IconButton";

export default function OffCanvas ({id, titulo, children, lado = 'start', visibleDesde = 'lg', clase = ''}) {
    return (
        <div className={`offcanvas-${visibleDesde} offcanvas-${lado} offcanvas-sidebar-${visibleDesde} ${clase}`} tabIndex="-1" id={id} aria-labelledby={`${id}-titulo`}>
            <div className="offcanvas-header border-bottom">
                <Heading id={`${id}-titulo`}>{titulo}</Heading>
                <IconButton icon="X" label="Cerrar" data-bs-dismiss="offcanvas" />
            </div>
            <div className="offcanvas-body d-flex flex-column gap-2">{children}</div>
        </div>
    )
}


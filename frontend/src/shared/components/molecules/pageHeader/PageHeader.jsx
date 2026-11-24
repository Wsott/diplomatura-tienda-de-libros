import Heading from "../../atoms/heading/Heading";

export default function PageHeader({ titulo, acciones }) {
    return (
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-3">
            <Heading grado={1} tamanho={3} clase="mb-0">{titulo}</Heading>
            {acciones && <div className="d-flex flex-wrap gap-2">{acciones}</div>}
        </div>
    )
}
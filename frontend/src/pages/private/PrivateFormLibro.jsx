import { useParams } from "react-router";
import PageHeader from "../../shared/components/molecules/pageHeader/PageHeader";
import FormLibro from "../../features/Libros/component/FormLibro";

// Pagina de alta (sin :id) o edicion (con :id) de un libro. Solo compone.
export default function PrivateFormLibro () {
    const { id } = useParams();

    return (
        <div>
            <PageHeader titulo="Alta y edición de libro" />
            <FormLibro key={id ?? 'nuevo'} id={id ? Number(id) : undefined} />
        </div>
    )
}

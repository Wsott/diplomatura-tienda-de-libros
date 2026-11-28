import { useState } from "react"
import { useLocation, useNavigate } from "react-router"
import Badge from "../../../shared/components/atoms/badge/Badge"
import Text from "../../../shared/components/atoms/text/Text"
import FilterBar from "../../../shared/components/organisms/filterBar/FilterBar"
import Paginacion from "../../../shared/components/molecules/paginacion/Paginacion"
import Tabla from "../../../shared/components/molecules/tabla/Tabla"
import ModalConfirmacion from "../../../shared/components/molecules/modalConfirmacion/ModalConfirmacion"
import Toast from "../../../shared/components/molecules/toast/Toast"
import { RUTAS } from "../../../app/router/rutas"
import { TODOS_ESTADOS_PROMOCION, cancelarPromocion, pararPromocion } from "../api/promocionesApi"
import { usePromociones } from "../hooks/usePromociones"
import { ESTADOS_PROMOCION, puedeCancelar, puedeEditar, puedeParar } from "../utils/estadoPromocion"

// Filtros con los que arranca la pantalla: sin filtrar nada
const FILTROS_INICIALES = { nombre: '', fecha: '', estado: TODOS_ESTADOS_PROMOCION };

// Opciones del filtro Estado: 'Todos' y despues el texto de cada estado
const OPCIONES_ESTADO = [TODOS_ESTADOS_PROMOCION, ...Object.values(ESTADOS_PROMOCION).map(e => e.texto)];

// Campos de la barra de filtros. La fecha deja solo las promociones vigentes ese dia.
const CAMPOS = [
    { id: 'fil-nombre', nombre: 'nombre', label: 'Nombre',  placeholder: 'Buscar por nombre' },
    { id: 'fil-fecha',  nombre: 'fecha',  label: 'Vigente en', tipo: 'date' },
    { id: 'fil-estado', nombre: 'estado', label: 'Estado',  tipo: 'select', opciones: OPCIONES_ESTADO },
];

const pesos = new Intl.NumberFormat('es-AR');

// Texto de la columna Tipo: '15%' o '$ 2.000'
const textoValor = (p) => p.tipo === 'porcentaje' ? `Porcentaje · ${p.valor}%` : `Monto fijo · $ ${pesos.format(p.valor)}`;

// Texto de la columna Alcance: 'Categoría: Novela', '4 libros' o 'Todo el catálogo'
function textoAlcance (p) {
    if (p.alcance === 'categoria') return `Categoría: ${p.detalleAlcance}`;
    if (p.alcance === 'libros_seleccionados') return `${p.detalleAlcance} ${p.detalleAlcance === 1 ? 'libro' : 'libros'}`;
    return 'Todo el catálogo';
}

// '2026-11-15' -> '15/11/2026' (se arma con texto para que la zona horaria no mueva el dia)
const formatearFecha = (iso) => iso.split('-').reverse().join('/');

// Listado de promociones: filtros + tabla + paginado.
// Guarda el estado de la consulta (filtros aplicados y pagina) y se lo pasa a usePromociones.
// Parar y cancelar piden confirmacion, se guardan en el navegador (ver promocionesLocal.js) y avisan con un Toast.
export default function ListaPromociones () {
    const [filtros, setFiltros] = useState(FILTROS_INICIALES);
    const [pagina, setPagina] = useState(1);
    const ubicacion = useLocation();
    // Toast que se esta mostrando: { id, tipo, mensaje } o null. Si se llega desde "Nueva promocion", arranca con su aviso.
    const [aviso, setAviso] = useState(() => ubicacion.state?.aviso ? { id: 0, tipo: 'success', mensaje: ubicacion.state.aviso } : null);
    const { datos, cargando, error } = usePromociones(filtros, pagina);
    const navigate = useNavigate();

    // Al buscar se aplican los filtros nuevos y se vuelve a la primera pagina
    const buscar = (valores) => {
        setFiltros(valores);
        setPagina(1);
    };

    const mostrarAviso = (tipo, mensaje) => setAviso({ id: Date.now(), tipo, mensaje }); // el id nuevo reinicia el Toast

    // Accion que espera confirmacion en la ventana: { titulo, texto, textoConfirmar, accion, promocion, mensajeOk } o null
    const [pendiente, setPendiente] = useState(null);

    // Ejecuta `accion(id)` ya confirmada, cierra la ventana y avisa el resultado con un Toast
    const ejecutarPendiente = async () => {
        try {
            await pendiente.accion(pendiente.promocion.id);
            mostrarAviso('success', pendiente.mensajeOk);
        } catch (e) {
            mostrarAviso('error', e.message);
        }
        setPendiente(null);
    };

    const columnas = [
        { titulo: 'Nombre',   render: p => <span className="fw-bold">{p.nombre}</span> },
        { titulo: 'Tipo',     render: textoValor },
        { titulo: 'Alcance',  render: textoAlcance },
        { titulo: 'Vigencia', render: p => `${formatearFecha(p.fechaInicio)} a ${formatearFecha(p.fechaFin)}` },
        { titulo: 'Estado',   render: p => <Badge tipo={ESTADOS_PROMOCION[p.estado].tipoBadge} clase="rounded-pill">{ESTADOS_PROMOCION[p.estado].texto}</Badge> },
    ];

    // Cada accion solo aparece en las promociones que la admiten (ver estadoPromocion.js)
    const acciones = [
        // lleva al formulario, ya cargado con los datos de la promocion
        { texto: 'Editar', visible: puedeEditar, onClick: p => navigate(`${RUTAS.panelAdminPromocionesEditar}/${p.id}`) },
        { texto: 'Parar', visible: puedeParar, onClick: p => setPendiente({
            titulo: '¿Parar esta promoción?', textoConfirmar: 'Sí, parar', accion: pararPromocion, promocion: p, mensajeOk: `Promoción «${p.nombre}» parada`,
            texto: `La promoción «${p.nombre}» dejará de aplicarse desde hoy y pasará a Finalizada.`,
        }) },
        { texto: 'Cancelar', visible: puedeCancelar, onClick: p => setPendiente({
            titulo: '¿Cancelar esta promoción?', textoConfirmar: 'Sí, cancelar promoción', accion: cancelarPromocion, promocion: p, mensajeOk: `Promoción «${p.nombre}» cancelada`,
            texto: `La promoción «${p.nombre}» no llegará a aplicarse.`,
        }) },
    ];

    return (
        <>
            <FilterBar campos={CAMPOS} etiquetaEnvio="Buscar" onBuscar={buscar} />

            {/* Solo la primera carga reemplaza a la tabla; despues se conserva la pagina anterior hasta que llega la nueva */}
            {error && <Text clase="mb-3">Ocurrió un error al cargar las promociones</Text>}
            {!error && !datos && cargando && <Text clase="mb-3">Cargando...</Text>}
            {!error && datos && (
                <>
                    <Tabla columnas={columnas} filas={datos.filas} acciones={acciones} vacio="No hay promociones que coincidan con la búsqueda" />
                    <div className="mt-3">
                        <Paginacion pagina={datos.pagina} totalPaginas={datos.totalPaginas} onCambiar={setPagina} />
                    </div>
                </>
            )}

            {pendiente && (
                <ModalConfirmacion titulo={pendiente.titulo} texto={pendiente.texto} textoConfirmar={pendiente.textoConfirmar}
                    onConfirmar={ejecutarPendiente} onCancelar={() => setPendiente(null)} />
            )}
            {aviso && <Toast key={aviso.id} tipo={aviso.tipo} mensaje={aviso.mensaje} onCerrar={() => setAviso(null)} />}
        </>
    )
}

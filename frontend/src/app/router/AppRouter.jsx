import PrivateCatalogoStock from "../../pages/private/PrivateCatalogoStock"
import PublicLayout from "../layout/PublicLayout"
import CarritoProvider from "../../features/Carrito/CarritoProvider"
import Catalogo from "../../pages/public/catalogo/Catalogo"
import Detalle from "../../pages/public/catalogo/Detalle"
import { Cart, Confirmacion } from "../../pages/public/carrito/Carrito"
import { Auth, Recuperar } from "../../pages/public/acceso/Acceso"
import Cuenta from "../../pages/public/cuenta/Cuenta"
import SeguimientoPedido from "../../pages/public/pedidos/SeguimientoPedido"
import ConsultarReclamar from "../../pages/public/solicitudes/ConsultarReclamar"
import Ayuda from "../../pages/public/ayuda/Ayuda"
import Contacto from "../../pages/public/contacto/Contacto"
import NoEncontrado from "../../pages/public/NoEncontrado"
import PublicInicio from "../../pages/public/PublicInicio"
import PrivateInicio from "../../pages/private/PrivateInicio"
import PrivateReporteVentas from "../../pages/private/PrivateReporteVentas"
import PrivateGastos from "../../pages/private/PrivateGastos"
import PrivateFormUsuario from "../../pages/private/PrivateFormUsuario"
import PrivateUsuarios from "../../pages/private/PrivateUsuarios"
import PrivateEditarPromocion from "../../pages/private/PrivateEditarPromocion"
import PrivateNuevaPromocion from "../../pages/private/PrivateNuevaPromocion"
import PrivatePromociones from "../../pages/private/PrivatePromociones"
import PrivateFormSolicitud from "../../pages/private/PrivateFormSolicitud"
import PrivateFormLibro from "../../pages/private/PrivateFormLibro"
import PrivateDeposito from "../../pages/private/PrivateDeposito"
import PrivatePedidos from "../../pages/private/PrivatePedidos"
import PrivateContinuarPedido from "../../pages/private/PrivateContinuarPedido"
import PrivateLayout from "../layout/PrivateLayout"
import { RUTAS } from "./rutas"
import { Routes, Route } from "react-router"

export default function AppRouter () {
    return (
        <Routes>
            <Route element={<CarritoProvider><PublicLayout /></CarritoProvider>}>
                <Route path={RUTAS.home} element={<PublicInicio />} />
                <Route path={RUTAS.catalogo} element={<Catalogo tipo="Catálogo" />} />
                <Route path={RUTAS.novedades} element={<Catalogo tipo="Novedades" />} />
                <Route path={RUTAS.ofertas} element={<Catalogo tipo="Ofertas" />} />
                <Route path={RUTAS.preventa} element={<Catalogo tipo="Preventa" />} />
                <Route path={RUTAS.libro} element={<Detalle />} />
                <Route path={RUTAS.carrito} element={<Cart />} />
                <Route path={RUTAS.confirmacion} element={<Confirmacion />} />
                <Route path={RUTAS.ingresar} element={<Auth />} />
                <Route path={RUTAS.recuperar} element={<Recuperar />} />
                <Route path={RUTAS.cuenta} element={<Cuenta vista="cuenta" />} />
                <Route path={RUTAS.datos} element={<Cuenta vista="datos" />} />
                <Route path={RUTAS.listas} element={<Cuenta vista="listas" />} />
                <Route path={RUTAS.pedido} element={<SeguimientoPedido />} />
                <Route path={RUTAS.solicitud} element={<ConsultarReclamar />} />
                <Route path={RUTAS.ayuda} element={<Ayuda />} />
                <Route path={RUTAS.contacto} element={<Contacto />} />
                <Route path="*" element={<NoEncontrado />} />
            </Route>

            {/* <Route element = {<RequireAuth/>}> */}
                <Route element = {<PrivateLayout/>}>
                    <Route path = {RUTAS.panelInicio} element = {<PrivateInicio/>}/>
                    <Route path = {RUTAS.panelStock} element = {<PrivateCatalogoStock/>}/>
                    <Route path = {RUTAS.panelStockNuevo} element = {<PrivateFormLibro/>}/>
                    <Route path = {`${RUTAS.panelStockEditar}/:id`} element = {<PrivateFormLibro/>}/>
                    <Route path = {RUTAS.panelDeposito} element = {<PrivateDeposito/>}/>
                    <Route path = {RUTAS.panelPedidos} element = {<PrivatePedidos/>}/>
                    <Route path = {`${RUTAS.panelPedidosContinuar}/:id`} element = {<PrivateContinuarPedido/>}/>
                    <Route path = {RUTAS.panelSolicitudNueva} element = {<PrivateFormSolicitud/>}/>
                    <Route path = {`${RUTAS.panelSolicitudEditar}/:id`} element = {<PrivateFormSolicitud/>}/>
                    <Route path = {RUTAS.panelAdminReportes} element = {<PrivateReporteVentas/>}/>
                    <Route path = {RUTAS.panelAdminGastos} element = {<PrivateGastos/>}/>
                    <Route path = {RUTAS.panelAdminRoles} element = {<PrivateUsuarios/>}/>
                    <Route path = {RUTAS.panelAdminRolesNuevo} element = {<PrivateFormUsuario modo="nuevo"/>}/>
                    <Route path = {`${RUTAS.panelAdminRolesVer}/:id`} element = {<PrivateFormUsuario modo="ver"/>}/>
                    <Route path = {`${RUTAS.panelAdminRolesEditar}/:id`} element = {<PrivateFormUsuario modo="editar"/>}/>
                    <Route path = {RUTAS.panelAdminPromociones} element = {<PrivatePromociones/>}/>
                    <Route path = {RUTAS.panelAdminPromocionesNueva} element = {<PrivateNuevaPromocion/>}/>
                    <Route path = {`${RUTAS.panelAdminPromocionesEditar}/:id`} element = {<PrivateEditarPromocion/>}/>
                </Route>
            {/* </Route> */}
        </Routes>
    )
}
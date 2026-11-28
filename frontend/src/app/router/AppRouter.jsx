import PrivateCatalogoStock from "../../pages/private/PrivateCatalogoStock"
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
import PrivatePedidos from "../../pages/private/PrivatePedidos"
import PrivateContinuarPedido from "../../pages/private/PrivateContinuarPedido"
import PrivatePlaceholder from "../../pages/private/PrivatePlaceholder"
import PrivateLayout from "../layout/PrivateLayout"
import { RUTAS } from "./rutas"
import { Routes, Route } from "react-router"

export default function AppRouter () {
    return (
        <Routes>

            {/* <Route element = {<RequireAuth/>}> */}
                <Route element = {<PrivateLayout/>}>
                    <Route path = {RUTAS.panelInicio} element = {<PrivateInicio/>}/>
                    <Route path = {RUTAS.panelStock} element = {<PrivateCatalogoStock/>}/>
                    <Route path = {RUTAS.panelStockNuevo} element = {<PrivateFormLibro/>}/>
                    <Route path = {`${RUTAS.panelStockEditar}/:id`} element = {<PrivateFormLibro/>}/>
                    <Route path = {RUTAS.panelDeposito} element = {<PrivatePlaceholder/>}/>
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
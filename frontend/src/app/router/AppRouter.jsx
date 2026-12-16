import RequireAuth from '../../features/acceso/components/RequireAuth'
import NotFound from '../../shared/pages/NotFound'
import { Ayuda } from '../../features/ayuda'
import { Contacto } from '../../features/contacto'
import { SeguimientoPedido, ConsultarReclamar } from '../../features/pedidos'
import PublicLayout from "../layout/PublicLayout"
import { CarritoProvider, Cart, Confirmacion } from "../../features/carrito"
import { Catalogo, Detalle } from "../../features/catalogo"
import { Auth, Recuperar } from "../../features/acceso"
import { Cuenta } from "../../features/cuenta"
import { PublicInicio } from "../../features/inicio"
import { PrivateCatalogoStock } from "../../features/stock"
import { PrivateInicio } from "../../features/panel"
import { PrivateReporteVentas } from "../../features/reportes"
import { PrivateGastos } from "../../features/gastos"
import { PrivateFormUsuario } from "../../features/usuarios"
import { PrivateUsuarios } from "../../features/usuarios"
import { PrivateEditarPromocion } from "../../features/promociones"
import { PrivateNuevaPromocion } from "../../features/promociones"
import { PrivatePromociones } from "../../features/promociones"
import { PrivateFormSolicitud } from "../../features/pedidos"
import { PrivateFormLibro } from "../../features/catalogo"
import { PrivateDeposito } from "../../features/deposito"
import { PrivatePedidos } from "../../features/pedidos"
import { PrivateContinuarPedido } from "../../features/pedidos"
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
                <Route element={<RequireAuth />}>
                <Route path={RUTAS.cuenta} element={<Cuenta vista="cuenta" />} />
                <Route path={RUTAS.datos} element={<Cuenta vista="datos" />} />
                <Route path={RUTAS.listas} element={<Cuenta vista="listas" />} />
                <Route path={RUTAS.pedido} element={<SeguimientoPedido />} />
                <Route path={RUTAS.solicitud} element={<ConsultarReclamar />} />
                </Route>
                <Route path={RUTAS.ayuda} element={<Ayuda />} />
                <Route path={RUTAS.contacto} element={<Contacto />} />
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
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}

import PublicLayout from "../layout/PublicLayout"
import CarritoProvider from "../../features/Carrito/CarritoProvider"
import Catalogo from "../../pages/public/catalogo/Catalogo"
import Detalle from "../../pages/public/catalogo/Detalle"
import { Cart, Confirmacion } from "../../pages/public/carrito/Carrito"
import { Auth, Recuperar } from "../../pages/public/acceso/Acceso"
import Cuenta from "../../pages/public/cuenta/Cuenta"
import PublicInicio from "../../pages/public/PublicInicio"
import PrivateInicio from "../../pages/private/PrivateInicio"
import PrivatePlaceholder from "../../pages/private/PrivatePlaceholder"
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
            </Route>

            {/* <Route element = {<RequireAuth/>}> */}
                <Route element = {<PrivateLayout/>}>
                    <Route path = {RUTAS.panelInicio} element = {<PrivateInicio/>}/>
                    <Route path = {RUTAS.panelStock} element = {<PrivatePlaceholder/>}/>
                    <Route path = {RUTAS.panelDeposito} element = {<PrivatePlaceholder/>}/>
                    <Route path = {RUTAS.panelPedidos} element = {<PrivatePlaceholder/>}/>
                    <Route path = {RUTAS.panelAdminReportes} element = {<PrivatePlaceholder/>}/>
                    <Route path = {RUTAS.panelAdminGastos} element = {<PrivatePlaceholder/>}/>
                    <Route path = {RUTAS.panelAdminRoles} element = {<PrivatePlaceholder/>}/>
                    <Route path = {RUTAS.panelAdminPromociones} element = {<PrivatePlaceholder/>}/>
                </Route>
            {/* </Route> */}
        </Routes>
    )
}
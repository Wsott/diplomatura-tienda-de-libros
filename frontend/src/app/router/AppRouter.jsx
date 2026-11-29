import PublicVistas from "../../pages/public/PublicVistas"
import PublicInicio from "../../pages/public/PublicInicio"
import PrivateInicio from "../../pages/private/PrivateInicio"
import PrivatePlaceholder from "../../pages/private/PrivatePlaceholder"
import PrivateLayout from "../layout/PrivateLayout"
import { RUTAS } from "./rutas"
import { Routes, Route } from "react-router"

export default function AppRouter () {
    return (
        <Routes>
            <Route path={RUTAS.home} element={<PublicInicio />} />
            <Route path="/catalogo" element={<PublicVistas vista="Catálogo" />} />
            <Route path="/novedades" element={<PublicVistas vista="Novedades" />} />
            <Route path="/ofertas" element={<PublicVistas vista="Ofertas" />} />
            <Route path="/preventa" element={<PublicVistas vista="Preventa" />} />
            <Route path="/libro/:id" element={<PublicVistas vista="detalle" />} />
            <Route path="/carrito" element={<PublicVistas vista="carrito" />} />
            <Route path="/compra/confirmacion" element={<PublicVistas vista="confirmacion" />} />
            <Route path="/ingresar" element={<PublicVistas vista="ingresar" />} />
            <Route path="/recuperar-contrasena" element={<PublicVistas vista="recuperar" />} />
            <Route path="/mi-cuenta" element={<PublicVistas vista="cuenta" />} />
            <Route path="/mi-cuenta/datos" element={<PublicVistas vista="datos" />} />
            <Route path="/mi-cuenta/listas" element={<PublicVistas vista="listas" />} />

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
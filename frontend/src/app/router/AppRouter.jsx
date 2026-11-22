import PrivateInicio from "../../pages/private/PrivateInicio"
import PrivateLayout from "../layout/PrivateLayout"
import { RUTAS } from "./rutas"
import { Routes, Route } from "react-router"

export default function AppRouter () {
    return (
        <Routes>

            {/* <Route element = {<RequireAuth/>}> */}
                <Route element = {<PrivateLayout/>}>
                    <Route path = {RUTAS.panelInicio} element = {<PrivateInicio/>}/>
                    <Route path = {RUTAS.panelStock} element = {<PrivateInicio/>}/>
                    <Route path = {RUTAS.panelDeposito} element = {<PrivateInicio/>}/>
                    <Route path = {RUTAS.panelPedidos} element = {<PrivateInicio/>}/>
                    <Route path = {RUTAS.panelAdminReportes} element = {<PrivateInicio/>}/>
                    <Route path = {RUTAS.panelAdminGastos} element = {<PrivateInicio/>}/>
                    <Route path = {RUTAS.panelAdminRoles} element = {<PrivateInicio/>}/>
                    <Route path = {RUTAS.panelAdminPromociones} element = {<PrivateInicio/>}/>
                </Route>
            {/* </Route> */}
        </Routes>
    )
}
import PublicLayout from "../layout/PublicLayout"
import { CarritoProvider, Cart, Confirmacion } from "../../features/carrito"
import { Catalogo, Detalle } from "../../features/catalogo"
import { Auth, Recuperar } from "../../features/acceso"
import { Cuenta } from "../../features/cuenta"
import { PublicInicio } from "../../features/inicio"
import PrivateInicio from "../../pages/private/PrivateInicio"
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
                </Route>
            {/* </Route> */}
        </Routes>
    )
}

import { Outlet, useLocation } from "react-router";
import Offcanvas from "../../shared/components/molecules/offcanvas/Offcanvas";
import PrivateNavBar from "../../shared/components/organisms/privateNavBar/PrivateNavBar";
import Button from "../../shared/components/atoms/button/Button";
import Heading from "../../shared/components/atoms/heading/Heading";
import { MENU_PERSONAL, MENU_ADMIN } from "../router/rutas";

export default function PrivateLayout ({}) {
    const { pathname } = useLocation();
    const botonesDe = (lista) => lista.map(({texto, url}) => (
        <Button
            key={url}
            url={url}
            anchoCompleto={true}
            variante={pathname == url? 'solid' : 'outline'}
        >
            {texto}
        </Button>
    ));

    return (
        <>
            <PrivateNavBar />
            <div className="d-lg-flex">
                <Offcanvas id={'private-layout-offcanvas'} clase="px-3 pt-4">
                    <Heading grado={6} clase="mb-0">PERSONAL</Heading>
                    {
                        botonesDe(MENU_PERSONAL)
                    }
                    <Heading grado={6} clase="mb-0 mt-3">ADMINISTRACION</Heading>
                    {
                        botonesDe(MENU_ADMIN)
                    }
                </Offcanvas>
                <main className="flex-grow-1 p-4">
                    <Outlet/>
                </main>
            </div>
        </>
    )
}
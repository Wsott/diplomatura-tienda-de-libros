import Logo from "../../atoms/logo/Logo";
import Badge from "../../atoms/badge/Badge";
import Navlink from "../../atoms/navlink/Navlink";
import Button from "../../atoms/button/Button"
import styles from './PrivateNavBar.module.css';
import Text from "../../atoms/text/Text";

export default function PrivateNavBar ({}) {

    return (
        <nav className={`navbar ${styles.privateNavBar} px-2`}>
            <div className="container-fluid d-flex justify-content-between align-items-center">
                <div className="d-flex gap-3 align-items-center">
                    <Logo imagen={'../../../../../public/logo.svg'} texto={'Lorem Ipsum'} />
                    <Text as="span" clase="pt-1">Gestion interna</Text>
                </div>
                <div className="d-flex align-items-center gap-3">
                    <span>Nombre Apellido</span>
                    <Badge tipo={'no-important'}>Rol: Administrador</Badge>
                    <Button url={'#'}>Cerrar</Button>
                </div>
            </div>
        </nav>
    )
}
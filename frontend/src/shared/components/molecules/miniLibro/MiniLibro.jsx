import Image from "../../atoms/image/Image";
import Text from "../../atoms/text/Text";

export default function MiniLibro ({ titulo, autor, portada}) {
    return (
        <div className="d-flex align-items-center gap-2">
            <div style={{ width: 36 }}>
                <Image src={portada} alt={titulo} />
            </div>
            <div>
                <Text negrita pequenho>{titulo}</Text>
                {autor && <Text secundario pequenho>{autor}</Text>}
            </div>
        </div>
    )
}

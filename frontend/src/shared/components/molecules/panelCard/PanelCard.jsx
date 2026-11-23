import Heading from '../../atoms/heading/Heading';
import Card from '../../atoms/card/Card';

export default function PanelCard ({ titulo, children, clase = ''}) {
    return (
        <Card padding='p-3' clase={`mb-3 ${clase}`}>
            {titulo && <Heading grado={2} tamanho={5} clase='mb-3'>{titulo}</Heading>}
            {children}
        </Card>
    )
}
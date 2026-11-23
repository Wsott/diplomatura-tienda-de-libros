import {
    ResponsiveContainer,
    BarChart, Bar,
    LineChart, Line,
    AreaChart, Area,
    PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';
import Text from '../../atoms/text/Text';

// Colores por defecto de las series (variables de index.css). Se usan en orden.
const COLORES = [
    'var(--color-primary)',
    'var(--info)',
    'var(--okay)',
    'var(--warning)',
    'var(--error)',
    'var(--no-important)',
];

// Para cada tipo cartesiano: el grafico que lo contiene y el elemento de cada serie
const BASES = { barras: BarChart, lineas: LineChart, area: AreaChart };
const SERIES = { barras: Bar, lineas: Line, area: Area };

// Props propias de cada tipo de serie
function propsSerie (tipo, color) {
    if (tipo === 'barras') return { fill: color, radius: [4, 4, 0, 0] };
    if (tipo === 'lineas') return { type: 'monotone', stroke: color, strokeWidth: 2 };
    return { type: 'monotone', stroke: color, fill: color, fillOpacity: 0.2, strokeWidth: 2 };
}

// Grafico generico. No sabe de que son los datos: cada uso le dice que mostrar.
// - tipo: 'barras' | 'lineas' | 'area' | 'torta'
// - datos: lista de objetos, ej. [{ dia: 'L', total: 1200 }, ...]
// - ejeX: campo de cada objeto que va en el eje X (en la torta, el nombre de cada porcion)
// - series: [{ clave, nombre?, color? }]. Cada serie es un campo numerico a graficar.
//   En barras/lineas/area puede haber varias; en la torta se usa solo la primera.
// - formatoValor: como se muestra un numero en el eje y en el tooltip (ej. con signo $)
// - formatoEtiqueta: titulo del tooltip. Recibe la fila de datos y devuelve el texto (ej. fila => fila.nombre).
//   Si no se pasa, el tooltip muestra el valor del eje X.
// - leyenda: true/false. Por defecto se muestra en la torta y cuando hay mas de una serie.
// - etiqueta: texto para lectores de pantalla que describe el grafico.
//
// El contenido del tooltip sale de tres lugares:
//   titulo -> formatoEtiqueta | nombre de cada serie -> series[].nombre | valor -> formatoValor
export default function Grafico ({ tipo = 'barras', datos = [], ejeX, series = [], alto = 260, formatoValor = (v) => v, formatoEtiqueta, leyenda, etiqueta, clase = '' }) {
    if (datos.length === 0) return <Text secundario clase={clase}>Sin datos para mostrar</Text>

    const colorDe = (i) => series[i]?.color ?? COLORES[i % COLORES.length];
    const verLeyenda = leyenda ?? (tipo === 'torta' || series.length > 1);
    const tooltip = (
        <Tooltip
            formatter={(valor, nombre) => [formatoValor(valor), nombre]}
            // items[0].payload es la fila de datos de la barra/punto sobre el que esta el mouse
            labelFormatter={(valorX, items) => (formatoEtiqueta && items?.[0] ? formatoEtiqueta(items[0].payload) : valorX)}
        />
    );

    let grafico;

    if (tipo === 'torta') {
        grafico = (
            <PieChart>
                <Pie data={datos} dataKey={series[0].clave} nameKey={ejeX} outerRadius="80%">
                    {datos.map((fila, i) => <Cell key={fila[ejeX]} fill={colorDe(i)} />)}
                </Pie>
                {tooltip}
                {verLeyenda && <Legend />}
            </PieChart>
        );
    } else {
        const Base = BASES[tipo];
        const Serie = SERIES[tipo];

        grafico = (
            <Base data={datos}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey={ejeX} tickLine={false} />
                <YAxis tickFormatter={formatoValor} tickLine={false} axisLine={false} width="auto" />
                {tooltip}
                {verLeyenda && <Legend />}
                {series.map((s, i) => (
                    <Serie key={s.clave} dataKey={s.clave} name={s.nombre ?? s.clave} {...propsSerie(tipo, colorDe(i))} />
                ))}
            </Base>
        );
    }

    return (
        <div role="img" aria-label={etiqueta} className={clase}>
            <ResponsiveContainer width="100%" height={alto}>
                {grafico}
            </ResponsiveContainer>
        </div>
    )
}

import { useState } from 'react';

const RATIOS = {
    '3x4': '133.33%',
    '1x1': '100%',
    '16x9': '56.25%',
};

// Imagen con proporcion fija (ratio) o con alto fijo (alto, en px).
// - Con src muestra la imagen recortada para llenar el recuadro (object-fit: cover).
// - Sin src, o si la imagen falla al cargar, muestra el recuadro con la etiqueta.
export default function Image ({ src, alt = '', ratio = '3x4', alto, etiqueta = 'Imagen', sinPuntas = false, clase = ''}) {
    // Guarda el src que fallo; si cambia el src se vuelve a intentar con el nuevo
    const [srcFallido, setSrcFallido] = useState(null);
    const redondeo = sinPuntas ? 'rounded' : '';

    if (src && src !== srcFallido) {
        const imagen = (
            <img
                src={src}
                alt={alt}
                loading="lazy"
                onError={() => setSrcFallido(src)}
                className="w-100 h-100 object-fit-cover"
            />
        );

        if (alto) {
            return <div className={`overflow-hidden ${redondeo} ${clase}`} style={{ height: alto }}>{imagen}</div>
        }
        // .ratio de Bootstrap estira el hijo directo para que ocupe todo el recuadro
        return <div className={`ratio overflow-hidden ${redondeo} ${clase}`} style={{ '--bs-aspect-ratio': RATIOS[ratio] }}>{imagen}</div>
    }

    // Recuadro de relleno (sin imagen)
    const base = `border text-secondary small ${redondeo} ${clase}`;

    if (alto) {
        return (
            <div className={`${base} d-flex align-items-center justify-content-center`} style={{ height: alto }}>
                {etiqueta}
            </div>
        )
    }
    return (
        <div className={`ratio ${base}`} style={{ '--bs-aspect-ratio': RATIOS[ratio] }}>
            <span className="d-flex align-items-center justify-content-center">{etiqueta}</span>
        </div>
    )
}

export default function TextArea ({id, rows = 3, placeholder, clase = '', ...rest}) {
    return (
        <textarea id={id} rows={rows} placeholder={placeholder} className={`form-control ${clase}`} {...rest} />
    );
}
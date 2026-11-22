export default function Card({padding = '', clase = '', children}) {

    return (
        <div className={`card border-dark ${clase}`}>
            <div className={`${padding} d-flex flex-column`}>
                {children}
            </div>
        </div>
    )
}
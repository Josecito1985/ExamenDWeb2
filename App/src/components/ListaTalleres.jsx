function ListaTalleres( { talleres, cargando, error, onSelectTaller } ) {
    if (cargando) return <p> Cargando talleres...</p>;
    if (error) return <p> Error al cargar los talleres: {error}</p>;
    if (!talleres || talleres.length === 0) return <p> No hay talleres disponibles.</p>;

    return (
        <div>
            <h2>Lista de talleres</h2>
            <ul>
                {talleres.map((taller) => (
                    <li key={taller.id}>
                        <p><strong>{taller.nombre}</strong> - {taller.profesor}</p>
                        <button onClick={() => onSelectTaller(taller)}>Ver detalle</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ListaTalleres;
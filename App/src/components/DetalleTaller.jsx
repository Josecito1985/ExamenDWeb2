function DetalleTaller( { taller, cargando, error } ) {
   if (cargando) return <p> Cargando detalle...</p>;
   if (error) return <p> Error al cargar el detalle: {error}</p>;
    if (!taller) return <p> Selecciona un taller de la lista para ver su detalle  .</p>;

   return (
      <div>
         <h2>Detalle del taller</h2>
         <p><strong>Profesor:</strong> {taller.nombre}</p>
         <p><strong>Duración:</strong> {taller.duracion}</p>
         <p><strong>Costo:</strong> {taller.costo}</p>
         <p><strong>Dia y Horario:</strong> {taller.diaHorario}</p>
         <p><strong>Requisitos:</strong> {taller.requisitos}</p>
      </div>
   );
}

export default DetalleTaller;
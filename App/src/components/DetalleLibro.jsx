function DetalleLibro( { libro, cargando, error } ) {
   if (cargando) return <p> Cargando detalle...</p>;
   if (error) return <p> Error al cargar el detalle: {error}</p>;
   if (!libro) return <p> Selecciona un libro de la lista para ver su detalle  .</p>;

   return (
      <div>
         <h2>Detalle del libro</h2>
         <p><strong>Autor :</strong> {libro.autor}</p>
         <p><strong>ISBN:</strong> {libro.isbn}</p>
         <p><strong>Páginas:</strong> {libro.paginas}</p>
         <p><strong>Editorial:</strong> {libro.editorial}</p>
         <p><strong>Sinopsis:</strong> {libro.si}</p>
      </div>
   );
}

export default DetalleLibro;
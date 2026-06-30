import { useState } from 'react'


function App() {
  return (
    <div>
      {/* Pasamos el array de items del menú como prop */}
      <Header menu={navigation.menuItems} />
      
      {/* Hero puede no necesitar props si es solo una imagen estática */}
      <Hero />
      
      {/* Pasamos un título y la lista de productos específicos */}
      <ProductSection 
        title="Componentes de PC" 
        products={productsData.componentes} 
      />
    </div>
  );
}

export default App;

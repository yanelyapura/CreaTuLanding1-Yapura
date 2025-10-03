import React from 'react';

const ItemListContainer = ({ greeting }) => {
  return (
    <div className="container-fluid">
      {/* Sección de bienvenida */}
      <div className="welcome-container">
        <h1 className="welcome-title">{greeting}</h1>
        <p className="welcome-subtitle">
          Descubre los mejores productos tecnológicos al mejor precio
        </p>
      </div>
      
      {/* Contenedor para el catálogo de productos */}
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-body text-center">
                <h2 className="card-title">Catálogo de Productos</h2>
                <p className="card-text">
                  Aquí se mostrarán todos los productos disponibles en nuestra tienda.
                  Próximamente podrás ver nuestro catálogo completo.
                </p>
                <div className="row mt-4">
                  <div className="col-md-4 mb-3">
                    <div className="card h-100">
                      <div className="card-body">
                        <h5 className="card-title">📱 Smartphones</h5>
                        <p className="card-text">Los últimos modelos de teléfonos inteligentes</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div className="card h-100">
                      <div className="card-body">
                        <h5 className="card-title">💻 Laptops</h5>
                        <p className="card-text">Computadoras portátiles para trabajo y entretenimiento</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div className="card h-100">
                      <div className="card-body">
                        <h5 className="card-title">🎧 Accesorios</h5>
                        <p className="card-text">Auriculares, cargadores y más accesorios</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemListContainer;

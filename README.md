# TechStore - Pre Entrega 1

## Descripción
Landing page para un e-commerce de productos tecnológicos desarrollado con React.

## Componentes Creados

### NavBar
- Barra de navegación principal
- Logo de la tienda (TechStore)
- Enlaces de navegación (Inicio, Productos, Categorías, Contacto)
- Integración del CartWidget

### CartWidget
- Widget del carrito de compras
- Icono de carrito con badge de cantidad
- Posicionado en la barra de navegación

### ItemListContainer
- Contenedor principal para el catálogo de productos
- Recibe props para personalización
- Mensaje de bienvenida configurable
- Vista previa de categorías de productos

## Tecnologías Utilizadas
- React 18.2.0
- Bootstrap 5.3.0
- CSS personalizado

## Instalación y Ejecución

1. Instalar dependencias:
```bash
npm install
```

2. Ejecutar en modo desarrollo:
```bash
npm start
```

3. Abrir [http://localhost:3000](http://localhost:3000) en el navegador

## Estructura del Proyecto
```
src/
├── components/
│   ├── NavBar.js
│   ├── CartWidget.js
│   └── ItemListContainer.js
├── App.js
├── App.css
├── index.js
└── index.css
```

## Características Implementadas
- ✅ Componente NavBar con logo y enlaces
- ✅ Componente CartWidget integrado en NavBar
- ✅ Componente ItemListContainer con props
- ✅ Uso de props para mensaje personalizable
- ✅ Estilos con Bootstrap y CSS personalizado
- ✅ Diseño responsive
- ✅ Estructura de componentes organizada

# E-commerce con Fake Store API

Aplicación web de e-commerce desarrollada con JavaScript vanilla que consume **Fake Store API** para mostrar productos, gestionar un carrito de compras y simular un proceso completo de checkout.

> 🌐 Demo en vivo: [pacifiko.vercel.app](https://pacifiko.vercel.app/)

## Funcionalidades

* **Listado de productos**: grid dinámico de productos con imagen, nombre y precio. Incluye carga progresiva mediante botón "Cargar más".
* **Detalle de producto**: visualización de información completa del producto (imagen, descripción, categoría, calificación y precio) con opción de agregarlo al carrito.
* **Carrito de compras**:

  * Persistencia mediante `localStorage`.
  * Agregar productos.
  * Modificar cantidades mediante botones de incremento y decremento.
  * Eliminar productos.
  * Cálculo automático de subtotal, IVA (12%) y total.
  * Sincronización con los endpoints de carrito de Fake Store API.
* **Checkout**:

  * Formulario de datos del cliente.
  * Validación de campos obligatorios y correo electrónico.
  * Simulación de creación de pedido utilizando el endpoint de carrito.
  * Confirmación de compra y limpieza del carrito después de completar el proceso.

## Tecnologías

* HTML5
* CSS3
* JavaScript (Vanilla JS, sin frameworks)
* Bootstrap 5 (mediante CDN) para diseño responsive
* Fake Store API como fuente de datos

La aplicación funciona completamente en el navegador y no utiliza backend propio. Toda la comunicación con datos externos se realiza mediante peticiones HTTP hacia la API pública.

## Estructura del proyecto

```
E-commerce (Fake Store API)/
├── index.html                 # Listado de productos
├── product.html               # Detalle del producto
├── cart.html                  # Carrito de compras
├── checkout.html              # Formulario de checkout
└── js/
    ├── api.js                 # Funciones para consumir Fake Store API
    ├── utils.js               # Funciones auxiliares y cálculos generales
    ├── cart.js                # Estado del carrito, localStorage y sincronización API
    ├── products.js            # Renderizado del listado de productos
    ├── product-detail.js      # Lógica de la página de detalle
    ├── cart-page.js            # Renderizado e interacción del carrito
    └── checkout.js             # Validación y confirmación de compra
```

## Cómo ejecutar el proyecto

Al ser una aplicación completamente frontend, no requiere instalación de dependencias ni configuración de servidor backend.

### Opción 1: Abrir directamente

1. Clonar o descargar este repositorio.
2. Abrir el archivo `index.html` en el navegador.

### Opción 2: Usando Live Server (recomendado)

1. Clonar el repositorio:

```bash
git clone https://github.com/wcabrera-2022060/pacifiko
```

2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Instalar la extensión **Live Server**.
4. Dar clic derecho sobre `index.html`.
5. Seleccionar **Open with Live Server**.

Se recomienda utilizar un servidor local para evitar restricciones de algunos navegadores al realizar peticiones `fetch` utilizando directamente el protocolo `file://`.

## Decisiones técnicas y limitaciones conocidas

### Persistencia del carrito

Aunque Fake Store API proporciona endpoints para manejar carritos (`POST`, `PUT`, `GET`), estos funcionan como una API simulada y no mantienen persistencia real de datos entre sesiones.

Por esta razón:

* El estado principal del carrito se administra mediante `localStorage`.
* `cart.js` es responsable de manejar la información real utilizada por la interfaz.
* Las operaciones hacia la API se realizan únicamente como sincronización y cumplimiento del requisito de integración.

### Órdenes

Fake Store API no cuenta con un módulo independiente de órdenes.

Para simular una compra:

* El checkout reutiliza el endpoint de creación de carritos.
* Se envía la información del pedido mediante `POST /carts`.
* Después de confirmar la compra, el carrito local se limpia.

### Carga de productos

La API no proporciona paginación real basada en páginas.

Por esta razón:

* Se obtiene el listado completo de productos mediante una petición.
* La funcionalidad "Cargar más" se implementa del lado del cliente mostrando los productos en bloques.

## Autor

**Welly Cabrera**

Repositorio:
https://github.com/wcabrera-2022060/pacifiko

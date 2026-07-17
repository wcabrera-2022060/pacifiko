const CART_STORAGE_KEY = "carrito";
const CART_ID = 1;
const USER_ID = 1;

// Local Storage
function obtenerCarritoLocal() {
    const data = localStorage.getItem(CART_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function guardarCarritoLocal(carrito) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(carrito));
}

// payload para la API
function construirPayload(carrito) {
    return {
        id: CART_ID,
        userId: USER_ID,
        products: carrito.map(item => ({
            id: item.id,
            title: item.title,
            price: item.price,
            description: item.description,
            category: item.category,
            image: item.image
        }))
    };
}

// Agregar
async function agregarAlCarrito(producto, cantidad = 1) {
    const carrito = obtenerCarritoLocal();

    const existente = carrito.find(item => item.id === producto.id);

    if (existente) {
        existente.quantity += cantidad;
    } else {
        carrito.push({
            ...producto,
            quantity: cantidad
        });
    }

    guardarCarritoLocal(carrito);

    try {
        await addCart(construirPayload(carrito));
    } catch (error) {
        console.warn("No se pudo sincronizar con la API:", error);
    }

    return carrito;
}

// Actualizar cantidad
async function actualizarCantidad(id, nuevaCantidad) {
    const carrito = obtenerCarritoLocal();

    const producto = carrito.find(item => item.id === id);

    if (!producto) return carrito;

    if (nuevaCantidad <= 0) {
        return eliminarDelCarrito(id);
    }

    producto.quantity = nuevaCantidad;

    guardarCarritoLocal(carrito);

    try {
        await updateCart(CART_ID, construirPayload(carrito));
    } catch (error) {
        console.warn("No se pudo sincronizar con la API:", error);
    }

    return carrito;
}

// Eliminar
async function eliminarDelCarrito(id) {
    const carrito = obtenerCarritoLocal();

    const nuevoCarrito = carrito.filter(item => item.id !== id);

    guardarCarritoLocal(nuevoCarrito);

    try {
        await updateCart(CART_ID, construirPayload(nuevoCarrito));
    } catch (error) {
        console.warn("No se pudo sincronizar con la API:", error);
    }

    return nuevoCarrito;
}

// Obtener carrito
function obtenerCarrito() {
    return obtenerCarritoLocal();
}

// Vaciar carrito
function vaciarCarrito() {
    localStorage.removeItem(CART_STORAGE_KEY);
}
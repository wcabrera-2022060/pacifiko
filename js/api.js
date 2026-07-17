const BASE_URL = "https://fakestoreapi.com";

/**
 * Obtiene todos los productos.
 * @returns {Promise<Array>}
 */
async function getProducts() {
    const res = await fetch(`${BASE_URL}/products`);
    if (!res.ok) {
        throw new Error(`Error al obtener productos: ${res.status}`);
    }
    return res.json();
}

/**
 * Obtiene un producto por su ID.
 * @param {number} id
 * @returns {Promise<Object>}
 */
async function getProductById(id) {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    if (!res.ok) {
        throw new Error(`Error al obtener producto ${id}: ${res.status}`);
    }
    return res.json();
}

/**
 * Crea un nuevo carrito.
 * @param {Object} cart
 * @returns {Promise<Object>}
 */
async function addCart(cart) {
    const res = await fetch(`${BASE_URL}/carts`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(cart),
    });

    if (!res.ok) {
        throw new Error(`Error al crear carrito: ${res.status}`);
    }

    return res.json();
}

/**
 * Obtiene un carrito por su ID.
 * @param {number} id
 * @returns {Promise<Object>}
 */
async function getCartById(id) {
    const res = await fetch(`${BASE_URL}/carts/${id}`);

    if (!res.ok) {
        throw new Error(`Error al obtener el carrito ${id}: ${res.status}`);
    }

    return res.json();
}

/**
 * Actualiza un carrito por su ID.
 * @param {number} id
 * @param {Object} cart
 * @returns {Promise<Object>}
 */
async function updateCart(id, cart) {
    const res = await fetch(`${BASE_URL}/carts/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(cart),
    });

    if (!res.ok) {
        throw new Error(`Error al actualizar el carrito ${id}: ${res.status}`);
    }

    return res.json();
}

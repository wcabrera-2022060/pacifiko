function renderizarResumenCheckout() {

    const contenedor = document.querySelector("#resumen-checkout");
    const carrito = obtenerCarrito();

    if (carrito.length === 0) {

        contenedor.innerHTML = `
            <p class="text-muted">
                No hay productos en el carrito.
            </p>
        `;

        return;
    }

    const { subtotal, iva, total } = calcularTotales(carrito);

    contenedor.innerHTML = `

        <ul class="list-group mb-3">

            ${carrito.map(item => `

                <li class="list-group-item d-flex justify-content-between">

                    <span>
                        ${item.title} x${item.quantity}
                    </span>

                    <span>
                        $${(item.price * item.quantity).toFixed(2)}
                    </span>

                </li>

            `).join("")}

        </ul>

        <div class="d-flex justify-content-between">
            <span>
                Subtotal:
            </span>

            <span>
                $${subtotal.toFixed(2)}
            </span>
        </div>

        <div class="d-flex justify-content-between">
            <span>
                IVA (12%):
            </span>

            <span>
                $${iva.toFixed(2)}
            </span>
        </div>

        <hr>

        <div class="d-flex justify-content-between fw-bold fs-5">

            <span>
                Total:
            </span>

            <span>
                $${total.toFixed(2)}
            </span>

        </div>
    `;
}



function validarFormulario(nombre, direccion, correo) {

    if (!nombre.trim() || !direccion.trim() || !correo.trim()) {

        return "Todos los campos son obligatorios.";

    }

    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regexCorreo.test(correo)) {

        return "El correo no es válido.";

    }

    return null;
}

async function manejarSubmitCheckout(e) {

    e.preventDefault();

    const nombre = document.querySelector("#nombre").value;
    const direccion = document.querySelector("#direccion").value;
    const correo = document.querySelector("#correo").value;
    const mensajeDiv = document.querySelector("#mensaje-checkout");
    const form = document.querySelector("#form-checkout");
    const errorValidacion = validarFormulario(nombre, direccion, correo);

    if (errorValidacion) {
        mensajeDiv.innerHTML = `
            <p class="text-danger">
                ${errorValidacion}
            </p>
        `;

        return;
    }

    const carrito = obtenerCarrito();

    if (carrito.length === 0) {
        mensajeDiv.innerHTML = `
            <p class="text-danger">
                Tu carrito está vacío.
            </p>
        `;

        return;
    }

    try {
        await addCart(construirPayload(carrito));
    } catch(error) {
        console.warn(
            "No se pudo sincronizar la orden con la API:",
            error
        );
    }

    vaciarCarrito();

    form.style.display = "none";

    const btnVolverCarrito = document.querySelector("#btn-volver-carrito");
    btnVolverCarrito.style.display = "none";

    mensajeDiv.innerHTML = `
    <div class="alert alert-success text-center">
        <h5 class="mb-3">
            ¡Gracias ${nombre}!
        </h5>

        <p>
            Tu pedido fue confirmado correctamente.
        </p>

        <a href="index.html" class="btn btn-primary">
            Volver a la tienda
        </a>
    </div>
`;
}

function inicializarCheckout() {

    renderizarResumenCheckout();

    const form = document.querySelector("#form-checkout");

    form.addEventListener(
        "submit",
        manejarSubmitCheckout
    );

}

document.addEventListener(
    "DOMContentLoaded",
    inicializarCheckout
);

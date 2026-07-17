function crearFilaCarrito(item) {
    const fila = document.createElement("div");
    fila.className = "row align-items-center border-bottom py-3";
    fila.dataset.id = item.id;

    fila.innerHTML = `
        <div class="col-2">
            <img src="${item.image}" 
                 class="img-fluid" 
                 alt="${item.title}" 
                 style="max-height:80px; object-fit:contain;">
        </div>

        <div class="col-4">
            <p class="mb-0">${item.title}</p>
        </div>

        <div class="col-2">
            <div class="input-group">

              <button 
                  class="btn btn-outline-secondary btn-restar"
                  data-id="${item.id}"
                  ${item.quantity === 1 ? "disabled" : ""}>
                  -
              </button>

              <span class="form-control text-center cantidad-producto">
                  ${item.quantity}
              </span>

              <button 
                  class="btn btn-outline-secondary btn-sumar"
                  data-id="${item.id}">
                  +
            </button>

          </div>
        </div>

        <div class="col-2">
            ${(item.price * item.quantity).toFixed(2)}
        </div>

        <div class="col-2">
            <button class="btn btn-outline-danger btn-sm btn-eliminar" 
                    data-id="${item.id}">
                Eliminar
            </button>
        </div>
    `;

    return fila;
}

function calcularTotales(carrito) {
    const subtotal = carrito.reduce(
        (acc, item) => acc + (item.price * item.quantity),
        0
    );

    const iva = subtotal * 0.12;

    const total = subtotal + iva;

    return {
        subtotal,
        iva,
        total
    };
}

function renderizarCarritoPagina() {
    const contenedor = document.querySelector("#carrito-items");
    const carrito = obtenerCarrito();

    contenedor.innerHTML = "";

    if (carrito.length === 0) {
        contenedor.innerHTML = `
            <p class="text-center text-muted">
                Tu carrito está vacío.
            </p>
        `;

        document.querySelector("#subtotal").textContent = "$0.00";
        document.querySelector("#iva").textContent = "$0.00";
        document.querySelector("#total").textContent = "$0.00";

        return;
    }

    carrito.forEach(item => {
        contenedor.appendChild(crearFilaCarrito(item));
    });

    const { subtotal, iva, total } = calcularTotales(carrito);

    document.querySelector("#subtotal").textContent =
        `$${subtotal.toFixed(2)}`;

    document.querySelector("#iva").textContent =
        `$${iva.toFixed(2)}`;

    document.querySelector("#total").textContent =
        `$${total.toFixed(2)}`;
}

function inicializarCarritoPagina() {
    const contenedor = document.querySelector("#carrito-items");

    renderizarCarritoPagina();

    // Eliminar producto
    contenedor.addEventListener("click", async (e) => {

    if (e.target.matches(".btn-eliminar")) {
        const id = Number(e.target.dataset.id);

        await eliminarDelCarrito(id);
        renderizarCarritoPagina();
    }


    if (e.target.matches(".btn-sumar")) {
        const id = Number(e.target.dataset.id);

        const carrito = obtenerCarrito();
        const producto = carrito.find(item => item.id === id);

        await actualizarCantidad(id, producto.quantity + 1);

        renderizarCarritoPagina();
    }


    if (e.target.matches(".btn-restar")) {
        const id = Number(e.target.dataset.id);

        const carrito = obtenerCarrito();
        const producto = carrito.find(item => item.id === id);

        if (producto.quantity > 1) {
            await actualizarCantidad(id, producto.quantity - 1);
            renderizarCarritoPagina();
        }
    }

  });
}

document.addEventListener("DOMContentLoaded", inicializarCarritoPagina);

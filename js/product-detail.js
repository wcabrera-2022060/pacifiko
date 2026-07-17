function renderizarDetalle(producto, contenedor) {
    const rate = producto.rating?.rate ?? "N/A";
    const count = producto.rating?.count ?? 0;

    contenedor.innerHTML = `
        <div class="col-md-5">
            <img src="${producto.image}" 
                 class="img-fluid"
                 alt="${producto.title}"
                 style="max-height:400px; object-fit:contain;">
        </div>

        <div class="col-md-7">
            <h3>${producto.title}</h3>

            <p class="text-muted text-capitalize">
                ${producto.category}
            </p>

            <p>${producto.description}</p>

            <p>
                ⭐ ${rate} (${count} valoraciones)
            </p>

            <h4 class="fw-bold">
                $${formatearPrecio(producto.price)}
            </h4>

            <button id="btn-agregar-carrito" class="btn btn-primary">
                Agregar al carrito
            </button>

            <div id="mensaje-carrito" class="mt-2"></div>
        </div>
    `;
}


async function inicializarDetalle() {
    const contenedor = document.querySelector("#detalle-producto");
    const id = obtenerIdDeURL();

    if (!id) {
        contenedor.innerHTML = `
            <p class="text-danger">
                Producto no especificado.
            </p>
        `;
        return;
    }

    try {
        const producto = await getProductById(id);

        renderizarDetalle(producto, contenedor);

        const btnAgregar = document.querySelector("#btn-agregar-carrito");
        const mensaje = document.querySelector("#mensaje-carrito");

        btnAgregar.addEventListener("click", async () => {
            try {
                await agregarAlCarrito(producto);

                mensaje.innerHTML = `
                    <span class="text-success">
                        Agregado al carrito ✓
                    </span>
                `;

                setTimeout(() => {
                    mensaje.innerHTML = "";
                }, 2000);

            } catch (error) {
                console.error("Error al agregar al carrito:", error);

                mensaje.innerHTML = `
                    <span class="text-danger">
                        No se pudo agregar al carrito.
                    </span>
                `;
            }
        });

    } catch (error) {
        console.error("Error al cargar producto:", error);

        contenedor.innerHTML = `
            <p class="text-danger">
                No se pudo cargar el producto.
            </p>
        `;
    }
}


document.addEventListener("DOMContentLoaded", inicializarDetalle);
const PRODUCTOS_POR_PAGINA = 8;

let todosLosProductos = [];
let productosRenderizados = 0;

function crearCardProducto(producto) {
    const col = document.createElement("div");
    col.className = "col-6 col-md-4 col-lg-3 mb-4";

    col.innerHTML = `
        <div class="card h-100">
            <img
                src="${producto.image}"
                class="card-img-top p-3"
                alt="${producto.title}"
                style="height:200px; object-fit:contain;"
            >

            <div class="card-body d-flex flex-column">
                <h6 class="card-title">${producto.title}</h6>

                <p class="card-text fw-bold mt-auto">
                    $${formatearPrecio(producto.price)}
                </p>

                <a href="product.html?id=${producto.id}"
                   class="btn btn-outline-primary btn-sm">
                    Ver detalle
                </a>
            </div>
        </div>
    `;

    return col;
}

function renderizarSiguienteLote(contenedor, btnCargarMas) {
    const inicio = productosRenderizados;
    const fin = inicio + PRODUCTOS_POR_PAGINA;

    const lote = todosLosProductos.slice(inicio, fin);

    lote.forEach(producto => {
        contenedor.appendChild(crearCardProducto(producto));
    });

    productosRenderizados += lote.length;

    if (productosRenderizados >= todosLosProductos.length) {
        btnCargarMas.style.display = "none";
    }
}

async function inicializarListado() {
    const contenedor = document.querySelector("#productos");
    const btnCargarMas = document.querySelector("#btn-cargar-mas");

    try {
        todosLosProductos = await getProducts();

        productosRenderizados = 0;
        contenedor.innerHTML = "";

        renderizarSiguienteLote(contenedor, btnCargarMas);

    } catch (error) {
        console.error("Error al cargar productos:", error);

        contenedor.innerHTML = `
            <div class="col-12">
                <p class="text-danger text-center">
                    No se pudieron cargar los productos.
                </p>
            </div>
        `;

        btnCargarMas.style.display = "none";
        return;
    }

    btnCargarMas.addEventListener("click", () => {
        renderizarSiguienteLote(contenedor, btnCargarMas);
    });
}

document.addEventListener("DOMContentLoaded", inicializarListado);
function formatearPrecio(precio) {
    return `$${precio.toFixed(2)}`;
}

function obtenerIdDeURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

function truncarTexto(texto, maxLength = 80) {
    return texto.length > maxLength 
        ? texto.slice(0, maxLength) + "..." 
        : texto;
}
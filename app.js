
// Lista donde se almacenan los productos
let productos = JSON.parse(localStorage.getItem("productos")) || [];

function guardarProductos() {
    localStorage.setItem("productos", JSON.stringify(productos));
}

// Elementos del formulario
const formProducto = document.getElementById("formProducto");
const tablaProductos = document.getElementById("tablaProductos");
const buscar = document.getElementById("buscar");
const productoVenta = document.getElementById("productoVenta");
const cantidadVenta = document.getElementById("cantidadVenta");
const btnVender = document.getElementById("btnVender");
const totalVenta = document.getElementById("totalVenta");
const mensaje = document.getElementById("mensaje");

// Registrar un producto
formProducto.addEventListener("submit", function(event) {
    event.preventDefault();

    const producto = {
        id: Date.now(),
        nombre: document.getElementById("nombre").value.trim(),
        referencia: document.getElementById("referencia").value.trim(),
        talla: document.getElementById("talla").value.trim(),
        color: document.getElementById("color").value.trim(),
        precio: Number(document.getElementById("precio").value),
        cantidad: Number(document.getElementById("cantidad").value)
    };

    if (producto.precio <= 0 || producto.cantidad < 0) {
        mensaje.textContent = "Verifica el precio y la cantidad.";
        return;
    }

    productos.push(producto);

guardarProductos();
mostrarProductos();
    actualizarOpcionesVenta();
    formProducto.reset();

    mensaje.textContent = "Producto registrado correctamente.";
});

// Mostrar productos en la tabla
function mostrarProductos() {
    tablaProductos.innerHTML = "";

    const texto = buscar.value.toLowerCase();

    const filtrados = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(texto) ||
        producto.referencia.toLowerCase().includes(texto)
    );

    filtrados.forEach(producto => {
        const fila = document.createElement("tr");

        [
            producto.nombre,
            producto.referencia,
            producto.talla,
            producto.color,
            "$" + producto.precio.toLocaleString("es-CO"),
            producto.cantidad
        ].forEach(dato => {
            const celda = document.createElement("td");
            celda.textContent = dato;
            fila.appendChild(celda);
        });

        const celdaAccion = document.createElement("td");
        const botonEliminar = document.createElement("button");

        botonEliminar.textContent = "Eliminar";
        botonEliminar.addEventListener("click", () => {
           productos = productos.filter(p => p.id !== producto.id);

guardarProductos();
mostrarProductos();
            actualizarOpcionesVenta();
        });

        celdaAccion.appendChild(botonEliminar);
        fila.appendChild(celdaAccion);
        tablaProductos.appendChild(fila);
    });
}

// Buscar productos
buscar.addEventListener("input", mostrarProductos);

// Actualizar productos disponibles para vender
function actualizarOpcionesVenta() {
    productoVenta.innerHTML = '<option value="">Seleccionar producto</option>';

    productos.forEach(producto => {
        const opcion = document.createElement("option");
        opcion.value = producto.id;
        opcion.textContent = producto.nombre + " - " + producto.referencia;
        productoVenta.appendChild(opcion);
    });
}

// Registrar una venta
btnVender.addEventListener("click", function() {
    const id = Number(productoVenta.value);
    const cantidad = Number(cantidadVenta.value);

    const producto = productos.find(p => p.id === id);

    if (!producto) {
        mensaje.textContent = "Selecciona un producto.";
        return;
    }

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        mensaje.textContent = "Ingresa una cantidad válida.";
        return;
    }

    if (cantidad > producto.cantidad) {
        mensaje.textContent = "No hay suficientes unidades disponibles.";
        return;
    }

    const total = producto.precio * cantidad;

    producto.cantidad -= cantidad;
    guardarProductos();

    mostrarProductos();
    actualizarOpcionesVenta();

    totalVenta.textContent = "Total: $" + total.toLocaleString("es-CO");
    mensaje.textContent = "Venta registrada correctamente.";

    cantidadVenta.value = "";
    productoVenta.value = "";
});

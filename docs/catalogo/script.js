const productos = [
    {
        nombre: "Pastel de chocolate",
        descripcion: "Un pastel de chocolate con moras y una fresa arriba cun un relleno de chocolate cremoso al estilo frances",
        precio: 150,
        imagen:"pastelchocolate.jpg"
    },
    {
        nombre: "Pay de queso",
        descripcion: "Un pay de queso cremoso decorado con moras fresa y crema al estilo frances",
        precio: 150,
        imagen: "paydequeso.jpg"
    },
    {
        nombre: "Pastel de platano",
        descripcion: "Un pastel de platano decorado con crema y nuezes trituradas al estilo frances",
        precio: 150,
        imagen: "pastelplatano.jpg"
    },
    {
        nombre: "Pay de limon",
        descripcion: "Un pay de limon con crema horneada al estilo frances",
        precio: 150,
        imagen: "paydelimon.jpg"
    }
];

const catalogo = document.getElementById("catalogo");

function crearTarjetaProducto(producto) {
const card = document.createElement('div');
card.className = 'producto-card';
const imagen = document.createElement('img');
imagen.src = producto.imagen;
imagen.alt = producto.nombre;
const titulo = document.createElement('h2');
titulo.textContent = producto.nombre;
const descripcion = document.createElement('p');
descripcion.textContent = producto.descripcion;
const precio = document.createElement('span');
precio.className = 'precio';
precio.textContent = `$${producto.precio.toFixed(2)}`;
const boton = document.createElement('button');
boton.className = 'btn-comprar';
boton.textContent = 'Comprar';
card.appendChild(imagen);
card.appendChild(titulo);
card.appendChild(descripcion);
card.appendChild(precio);
card.appendChild(boton);
return card;
}

function renderizarCatalogo() {
productos.forEach(producto => {
const tarjeta = crearTarjetaProducto(producto);
catalogo.appendChild(tarjeta);
});
}

window.onload = renderizarCatalogo;
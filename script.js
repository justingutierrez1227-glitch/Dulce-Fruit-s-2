// ======================================
// DULCE FRUIT'S
// JavaScript Principal
// ======================================

// Mensaje de bienvenida
window.addEventListener("load", () => {
    console.log("Bienvenido a DULCE FRUIT'S");
});

// ==============================
// Navbar cambia al hacer scroll
// ==============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.classList.add("shadow");
        navbar.style.background = "#146c43";

    } else {

        navbar.classList.remove("shadow");
        navbar.style.background = "";

    }

});

// ==============================
// Animación de tarjetas
// ==============================

const tarjetas = document.querySelectorAll(".card");

tarjetas.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px) scale(1.03)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px) scale(1)";

    });

});

// ==============================
// Botón Comprar
// ==============================

const botones = document.querySelectorAll(".comprar");

botones.forEach(btn => {

    if(btn.textContent.trim() === "Comprar"){

        btn.addEventListener("click", () => {

            alert("Producto agregado a tu pedido.");

        });

    }

});

// ==============================
// Formulario
// ==============================

const formulario = document.querySelector("form");

if(formulario){

formulario.addEventListener("submit",function(){

alert("Gracias por comunicarte con DULCE FRUIT'S. Tu mensaje fue enviado correctamente.");

});

}

// ==============================
// Animación al hacer scroll
// ==============================

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0px)";

}

});

});

document.querySelectorAll("section").forEach(sec=>{

sec.style.opacity="0";
sec.style.transform="translateY(50px)";
sec.style.transition=".8s";

observer.observe(sec);

});

// ==============================
// Botón Volver Arriba
// ==============================

const volver = document.createElement("button");

volver.innerHTML="⬆";

volver.style.position="fixed";
volver.style.bottom="100px";
volver.style.right="30px";
volver.style.width="50px";
volver.style.height="50px";
volver.style.border="none";
volver.style.borderRadius="50%";
volver.style.background="#198754";
volver.style.color="white";
volver.style.fontSize="22px";
volver.style.cursor="pointer";
volver.style.display="none";
volver.style.zIndex="999";

document.body.appendChild(volver);

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

volver.style.display="block";

}else{

volver.style.display="none";

}

});

volver.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

// ==============================
// Fecha automática en consola
// ==============================

const fecha = new Date();

console.log("Página cargada el:", fecha.toLocaleString());

// ==============================
// Reloj digital
// ==============================

function actualizarHora(){

const ahora = new Date();

const hora = ahora.toLocaleTimeString();

console.log("Hora:",hora);

}

setInterval(actualizarHora,1000);

//==========================
// CARRITO DULCE FRUIT'S
//==========================

let carrito = [];

const contenido = document.getElementById("listaCarrito");
const total = document.getElementById("total");
const cantidad = document.getElementById("cantidadCarrito");

botones.forEach(boton=>{

boton.addEventListener("click",()=>{

const nombre = boton.dataset.nombre;

const precio = parseInt(boton.dataset.precio);

const existe = carrito.find(p=>p.nombre===nombre);

if(existe){

existe.cantidad++;

}else{

carrito.push({

nombre,

precio,

cantidad:1

});

}

actualizarCarrito();

});

});

function actualizarCarrito(){

contenido.innerHTML="";

let suma=0;

let totalProductos=0;

carrito.forEach((producto,index)=>{

suma+=producto.precio*producto.cantidad;

totalProductos+=producto.cantidad;

contenido.innerHTML+=`

<div class="border rounded p-2 mb-2">

<h6>${producto.nombre}</h6>

<p>

Cantidad: ${producto.cantidad}

</p>

<p>

₡${producto.precio}

</p>

<div class="d-flex gap-2">

<button class="btn btn-success btn-sm"

onclick="sumar(${index})">

+

</button>

<button class="btn btn-warning btn-sm"

onclick="restar(${index})">

-

</button>

<button class="btn btn-danger btn-sm"

onclick="eliminar(${index})">

🗑

</button>

</div>

</div>

`;

});

cantidad.innerText=totalProductos;

total.innerText=suma.toLocaleString();

localStorage.setItem("carrito",JSON.stringify(carrito));

}

function sumar(i){

carrito[i].cantidad++;

actualizarCarrito();

}

function restar(i){

carrito[i].cantidad--;

if(carrito[i].cantidad<=0){

carrito.splice(i,1);

}

actualizarCarrito();

}

function eliminar(i){

carrito.splice(i,1);

actualizarCarrito();

}

document.getElementById("vaciar").onclick = () => {

carrito=[];

actualizarCarrito();

}

const guardado=localStorage.getItem("carrito");

if(guardado){

carrito=JSON.parse(guardado);

actualizarCarrito();

}

javascript
// =====================================
// CARRITO DULCE FRUIT'S V3
// =====================================

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const listaCarrito = document.getElementById("listaCarrito");
const total = document.getElementById("total");
const cantidadCarrito = document.getElementById("cantidadCarrito");

// Agregar productos
document.querySelectorAll(".comprar").forEach(boton => {

    boton.addEventListener("click", () => {

        const producto = boton.dataset.producto;
        const precio = Number(boton.dataset.precio);

        const existe = carrito.find(item => item.producto === producto);

        if (existe) {

            existe.cantidad++;

        } else {

            carrito.push({
                producto,
                precio,
                cantidad: 1
            });

        }

        guardarCarrito();

        actualizarCarrito();

    });

});

// Mostrar carrito

function actualizarCarrito() {

    listaCarrito.innerHTML = "";

    let totalGeneral = 0;

    let cantidadGeneral = 0;

    carrito.forEach((item, index) => {

        totalGeneral += item.precio * item.cantidad;

        cantidadGeneral += item.cantidad;

        listaCarrito.innerHTML += `

<div class="card mb-2">

<div class="card-body">

<h6>${item.producto}</h6>

<p>

Cantidad:

<b>${item.cantidad}</b>

</p>

<p>

₡${item.precio.toLocaleString()}

</p>

<div class="d-flex gap-2">

<button class="btn btn-success btn-sm"

onclick="sumar(${index})">

+

</button>

<button class="btn btn-warning btn-sm"

onclick="restar(${index})">

-

</button>

<button class="btn btn-danger btn-sm"

onclick="eliminar(${index})">

🗑

</button>

</div>

</div>

</div>

`;

    });

    total.textContent = totalGeneral.toLocaleString();

    cantidadCarrito.textContent = cantidadGeneral;

}

// Guardar carrito

function guardarCarrito() {

    localStorage.setItem("carrito", JSON.stringify(carrito));

}

// Aumentar cantidad

function sumar(i) {

    carrito[i].cantidad++;

    guardarCarrito();

    actualizarCarrito();

}

// Disminuir cantidad

function restar(i) {

    carrito[i].cantidad--;

    if (carrito[i].cantidad <= 0) {

        carrito.splice(i, 1);

    }

    guardarCarrito();

    actualizarCarrito();

}

// Eliminar producto

function eliminar(i) {

    carrito.splice(i, 1);

    guardarCarrito();

    actualizarCarrito();

}

// Vaciar carrito

document.getElementById("vaciar").addEventListener("click", () => {

    carrito = [];

    guardarCarrito();

    actualizarCarrito();

});

// Mostrar al cargar

actualizarCarrito();

javascript
//======================================
// FINALIZAR COMPRA POR WHATSAPP
//======================================

const numeroWhatsApp = "50661732122";

document.getElementById("finalizarCompra").addEventListener("click", () => {

    if (carrito.length === 0) {

        alert("El carrito está vacío.");

        return;

    }

    let mensaje = "🛒 *PEDIDO DULCE FRUIT'S*%0A%0A";

    let totalPedido = 0;

    carrito.forEach(item => {

        mensaje += `🍎 ${item.producto}%0A`;
        mensaje += `Cantidad: ${item.cantidad}%0A`;
        mensaje += `Subtotal: ₡${(item.precio * item.cantidad).toLocaleString()}%0A%0A`;

        totalPedido += item.precio * item.cantidad;

    });

    mensaje += "----------------------------%0A";
    mensaje += `💰 *TOTAL:* ₡${totalPedido.toLocaleString()}%0A%0A`;
    mensaje += "Nombre:%0A";
    mensaje += "Dirección:%0A";
    mensaje += "Teléfono:%0A%0A";
    mensaje += "Gracias por comprar en DULCE FRUIT'S 🍎🥬";

    window.open(

        `https://wa.me/${numeroWhatsApp}?text=${mensaje}`,

        "_blank"

    );

});

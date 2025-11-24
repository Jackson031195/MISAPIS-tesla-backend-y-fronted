const API_URL = "http://localhost:3000/api/tesla";

const listaTesla = document.getElementById("lista-teslas");
const carritoLista = document.getElementById("carrito-lista");
const totalSpan = document.getElementById("total");

const formSection = document.getElementById("formulario-section");
const form = document.getElementById("form-tesla");

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalModelo = document.getElementById("modal-modelo");
const modalAño = document.getElementById("modal-año");
const modalAutonomia = document.getElementById("modal-autonomia");
const modalPrecio = document.getElementById("modal-precio");
const modalDisponible = document.getElementById("modal-disponible");
const cerrarModal = document.getElementById("cerrar-modal");

let carrito = [];
let total = 0;

// Mostrar / ocultar formulario
document.getElementById("btn-agregar").onclick = () => formSection.style.display = "flex";
document.getElementById("btn-cerrar-form").onclick = () => formSection.style.display = "none";

// Cargar Tesla al inicio
document.addEventListener("DOMContentLoaded", cargarTesla);

// Función para cargar todos los modelos
async function cargarTesla() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();

        listaTesla.innerHTML = "";
        if(!data.teslas || data.teslas.length===0){
            listaTesla.innerHTML = "<p>No hay modelos disponibles.</p>";
            return;
        }

        data.teslas.forEach(tesla => {
            const cardHTML = crearCardTesla(tesla);
            listaTesla.innerHTML += cardHTML;
        });

        // Reaplicar eventos a botones de favoritos
        document.querySelectorAll(".btn-fav").forEach(btn=>{
            btn.addEventListener("click", e=>{
                const id = btn.dataset.id;
                const precio = Number(btn.dataset.precio);
                const nombre = btn.dataset.nombre;
                agregarCarrito(id, precio, nombre);
                e.stopPropagation();
            });
        });

    } catch(err){
        listaTesla.innerHTML = "<p>Error al cargar modelos.</p>";
        console.error(err);
    }
}

// Crear HTML de cada card
function crearCardTesla(tesla){
    const imgSrc = tesla.img ? tesla.img : "";
    return `
        <div class="card-tesla" onclick="abrirModal('${imgSrc}','${tesla.modelo}',${tesla.año},${tesla.autonomia},${tesla.precio},${tesla.disponible})">
            ${imgSrc ? `<img src="${imgSrc}" alt="${tesla.modelo}">` : ""}
            <h3>${tesla.modelo}</h3>
            <p>Año: ${tesla.año}</p>
            <p>Autonomía: ${tesla.autonomia || "N/A"} km</p>
            <p>Precio: $${tesla.precio}</p>
            <p>Disponible: ${tesla.disponible ? "Sí" : "No"}</p>
            ${tesla.disponible ? `<button class="btn-fav" data-id="${tesla._id}" data-precio="${tesla.precio}" data-nombre="${tesla.modelo}">⭐ Añadir a favoritos</button>` : ""}
        </div>
    `;
}

// Agregar modelo al backend
form.addEventListener("submit", async e=>{
    e.preventDefault();
    const data={
        img: document.getElementById("img").value,
        modelo: document.getElementById("modelo").value,
        año: Number(document.getElementById("año").value),
        autonomia: Number(document.getElementById("autonomia").value),
        precio: Number(document.getElementById("precio").value),
        disponible: document.getElementById("disponible").value === "true"
    };

    try{
        await fetch(API_URL,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(data)
        });
        form.reset();
        formSection.style.display="none";
        cargarTesla(); // refresca lista
    }catch(err){
        alert("Error al guardar modelo");
        console.error(err);
    }
});

// Funciones del carrito
function agregarCarrito(id, precio, nombre){
    carrito.push({id,nombre,precio});
    total += precio;
    actualizarCarrito();
}

function actualizarCarrito(){
    carritoLista.innerHTML = "";
    carrito.forEach(item=>{
        const li = document.createElement("li");
        li.textContent = `${item.nombre} - $${item.precio}`;
        carritoLista.appendChild(li);
    });
    totalSpan.textContent = total;
}

// Modal detalles
function abrirModal(img,modelo,año,autonomia,precio,disponible){
    modal.style.display = "flex";
    modalImg.src = img;
    modalModelo.textContent = modelo;
    modalAño.textContent = "Año: "+año;
    modalAutonomia.textContent = "Autonomía: "+(autonomia||"N/A")+" km";
    modalPrecio.textContent = "Precio: $"+precio;
    modalDisponible.textContent = "Disponible: "+(disponible?"Sí":"No");
}

cerrarModal.onclick = ()=> modal.style.display="none";
window.onclick = e => { if(e.target==modal) modal.style.display="none"; }

// Buscador
document.getElementById("buscador").addEventListener("input", e=>{
    const texto = e.target.value.toLowerCase();
    const cards = document.querySelectorAll(".card-tesla");
    cards.forEach(card=>{
        const nombre = card.querySelector("h3").textContent.toLowerCase();
        card.style.display = nombre.includes(texto) ? "block" : "none";
    });
});

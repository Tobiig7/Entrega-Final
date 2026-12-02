const juegosEnTendencia = [
  {
    id: 1,
    nombre: "Grand Theft Auto VI",
    precio: 79.99,
    imagen: "GTA6.png"
  },
  {
    id: 2,
    nombre: "Horizon Forbidden West™ ",
    precio: 64.99,
    imagen: "Horizon.jpg"
  },
  {
    id: 3,
    nombre: "God of War Ragnarök",
    precio: 64.99,
    imagen: "GOW.png"
  },
  {
    id: 4,
    nombre: "EA Sports FC 27",
    precio: 69.99,
    imagen: "FC27.png"
  },
  {
    id: 5,
    nombre: "F1® 25: Pack de Temporada 2026",
    precio: 59.99,
    imagen: "F126.jpg"
  }
];

let juegos = [
  {
    id: 1,
    nombre: "Grand Theft Auto VI",
    precio: 79.99,
    imagen: "GTA6.png"
  },
  {
    id: 2,
    nombre: "Horizon Forbidden West™ ",
    precio: 64.99,
    imagen: "Horizon.jpg"
  },
  {
    id: 3,
    nombre: "God of War Ragnarök",
    precio: 64.99,
    imagen: "GOW.png"
  },
  {
    id: 4,
    nombre: "EA Sports FC 27",
    precio: 69.99,
    imagen: "FC27.png"
  },
  {
    id: 5,
    nombre: "F1® 25: Pack de Temporada 2026",
    precio: 59.99,
    imagen: "F126.jpg"
  },
  {
    id: 6,
    nombre: "Red Dead Redemption 2",
    precio: 59.99,
    imagen: "RDR2.png"
  },
  {
    id: 7,
    nombre: "Marvel's Spider-Man 2",
    precio: 64.99,
    imagen: "SpiderMan2.png"
  },
  {
    id: 8,
    nombre: "The Last of Us™ Part II Rem.",
    precio: 54.99,
    imagen: "TLOU2.png"
  },
  {
    id: 9,
    nombre: "Cyberpunk 2077: Ultimate Edition",
    precio: 63.99,
    imagen: "Cyberpunk2077.png"
  },
  {
    id: 10,
    nombre: "Resident Evil Requiem",
    precio: 44.99,
    imagen: "RERequiem.png"
  }
];


function mostrarJuegos(listaJuegos, idContenedor) {

    const contenedor = document.getElementById(idContenedor);

    listaJuegos.forEach(juego => {

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("card-producto");

        const imagen = document.createElement("img");
        imagen.src = juego.imagen || juego.thumb;
        imagen.alt = juego.nombre || juego.title;

        const nombreH3 = document.createElement("h3");
        nombreH3.textContent = juego.nombre || juego.title;

        const precioP = document.createElement("p");
        precioP.textContent = `$${juego.precio || juego.salePrice}`;

        const botonCarrito = document.createElement("button");
        botonCarrito.textContent = "Agregar al carrito";
        botonCarrito.classList.add("btn-carrito");

        botonCarrito.addEventListener("click", () => {
            agregarAlCarrito(juego);
        });

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(nombreH3);
        tarjeta.appendChild(precioP);
        tarjeta.appendChild(botonCarrito);

        contenedor.appendChild(tarjeta);
    });
}

mostrarJuegos(juegosEnTendencia, "contenedor-productos");

fetch("https://www.cheapshark.com/api/1.0/deals?pageSize=10")
.then(res => res.json())
.then(juegosAPI => {

    juegosAPI.forEach(juego => {

        juegos.push({
            id: juego.gameID,
            nombre: juego.title,
            precio: juego.salePrice,
            imagen: juego.thumb
        });

    });

    mostrarJuegos(juegos, "contenedor-productos2");
});


let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

actualizarContador();
mostrarCarrito();

function actualizarContador(){
    document.getElementById("cantidad-carrito").textContent=carrito.length;
    localStorage.setItem("carrito", JSON.stringify(carrito));
}



function agregarAlCarrito(juegos) {
    carrito.push(juegos);
    actualizarContador();
    mostrarCarrito();
}


function mostrarCarrito(){
  const lista=document.getElementById("lista-carrito");
  if(!lista) return;
  lista.innerHTML="";
  let total=0;
  carrito.forEach((juego, indice)=>{
    total=total+Number(juego.precio);
    lista.innerHTML += `
    <div>
        ${juego.nombre} - $${juego.precio}
        <button id ="eliminar" onclick="eliminarProducto(${indice})">
            Eliminar
        </button>
    </div>
`;
  });
      document.getElementById("total").textContent = total;

}


function eliminarProducto(indice){

    carrito.splice(indice, 1);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    actualizarContador();

    mostrarCarrito();
}

document.getElementById("btn-carrito") .addEventListener("click", () => {

    const carrito = document.getElementById("carrito");

    if (carrito.style.display === "none") {
        carrito.style.display = "block";
    } else {
        carrito.style.display = "none";
    }

});

document.getElementById("finalizarCompra") .addEventListener("click", ()=>{
  if(carrito.length==0){
    alert("Carrito vacio.")
  }
  else{
  alert("Gracias por su compra.");
  carrito = [];
  localStorage.setItem("carrito", JSON.stringify(carrito));
  actualizarContador();
  mostrarCarrito();
}})



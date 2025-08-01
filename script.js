// Espera que todo el contenido de la página esté cargado
document.addEventListener("DOMContentLoaded", () => {
 
    // Detecta en qué página estás y asigna la función de scroll correspondiente
    if (document.body.classList.contains("scroll-index")) {
     window.onscroll = mostrar1;
    } else if (document.body.classList.contains("scroll-historia")) {
     window.onscroll = mostrar2;
    } else if (document.getElementById("juego")) {
     window.onscroll = mostrar2;
    }

      // Inserta un SVG (monitor con teclado y líneas de código)
    const svgContenedor = document.getElementById("svgContenedor");
    svgContenedor.innerHTML = 
    `<svg id="svgLogo" width="200" height="120">
       /*-- Monitor --*/
       <rect x="38" y="24" width="84" height="56" fill="#2F3645" stroke="black" stroke-width="2.5"/>
       <rect x="45" y="31" width="70" height="42" fill="black"/>
       
       /*-- Código en pantalla (Tambien podia utilizar line)--*/
       <rect x="48.5" y="34.5" width="56" height="3.5" fill="black" class="codigo"/>
       <rect x="48.5" y="41.5" width="35" height="3.5" fill="black" class="codigo"/>
       <rect x="48.5" y="48.5" width="21" height="3.5" fill="black" class="codigo"/>
       <rect x="48.5" y="55.5" width="42" height="3.5" fill="black" class="codigo"/>
       <rect x="48.5" y="62.5" width="42" height="3.5" fill="black" class="codigo"/>
   
       /*-- Base del monitor --*/
       <rect x="69.5" y="81" width="21" height="15" fill="#3F4F63"/>
   
       /*-- Teclado --*/
       <polygon points="50 100,110 100 ,130 113.78,30 113.78" fill="#767a81de" stroke="#2F3645" stroke-width="2"></polygon>
       <polygon points="55 102,105 102  ,122 111.78,38 111.78" fill="#000000" stroke="#2F3645"></polygon>
    </svg>`;

    const svgLogo = document.getElementById("svgLogo");

    // Al hacer click en el logo SVG, lo oculta y vuelve a mostrar después de 3 segundos
    svgLogo.addEventListener("click", () => {
        svgLogo.style.display = "none"; // Oculto el SVG
        setTimeout(() => {
            svgLogo.style.display = "block"; // Lo vuelvo a mostrar después de 3 segundos
        }, 3000);
    });

    /*historia HTML*/
    /*Video*/
    const video = document.querySelector('video');
    const playBoton = document.getElementById("playVideo");
    const pauseBoton = document.getElementById("pauseVideo");
    const tiempoVideo = document.getElementById("tiempoVideo");

    if (video && playBoton && pauseBoton && tiempoVideo) {
        playBoton.addEventListener('click', () => {
            video.play();
        });

        pauseBoton.addEventListener('click', () => {
            video.pause();
        });

        // Muestra el tiempo actual del video en formato mm:ss
        video.addEventListener("timeupdate", () => {
            let minutos = Math.floor(video.currentTime / 60);
            let segundos = Math.floor(video.currentTime % 60);
            if (minutos < 10) minutos = "0" + minutos;
            if (segundos < 10) segundos = "0" + segundos;
            tiempoVideo.textContent = `${minutos}:${segundos}`;
        });
    }

    /*ponerapruba.html */
    /*Rompecabezas */
    const imagenes = document.querySelectorAll(".imagenes");
    const cajas = document.querySelectorAll(".caja");
    
    // Permite arrastrar las imágenes
    imagenes.forEach(img => {
        img.addEventListener("dragstart", dragStart);
    });
    
    // Configurar las cajas para que acepten imágenes arrastradas
    cajas.forEach(caja => {
        caja.addEventListener("dragover", dragOver);//Permite que se pueda soltar un elemento (por defecto no se puede).
        caja.addEventListener("dragenter", dragEnter);//Se dispara cuando el cursor entra a la caja mientras arrastra. Se puede usar para resaltar la caja.
        caja.addEventListener("dragleave", dragLeave);//Se dispara cuando el cursor sale de la caja sin soltar nada. Se puede usar para quitar el resaltado.
        caja.addEventListener("drop", drop);//Se ejecuta cuando efectivamente se suelta la imagen. Acá es donde movés la imagen al casillero.
    });

    
    //creo los eventos del paso del mouse
    document.querySelectorAll('.caja').forEach(caja => {
        caja.addEventListener('mouseover', () => {
            caja.style.backgroundColor = colorNegro;
            caja.style.color = colorBlanco;  // Cambia el color del texto
        });
        caja.addEventListener('mouseout', () => {
            caja.style.backgroundColor = colorGris;  // Vuelve al color original
            caja.style.color = colorBlanco;  // Vuelve al color del texto original
        });
    });
});

// Guardo los los colores del CSS para usarlos en el JS
const rootStyles = getComputedStyle(document.documentElement);
const colorNegro = rootStyles.getPropertyValue('--color-negro').trim();
const colorGris = rootStyles.getPropertyValue('--color-gris').trim();
const colorBlanco = rootStyles.getPropertyValue('--color-blanco').trim();

// Muestra animación en tarjetas de index.html al hacer scroll
const mostrar1 = () => { 
        const scrollTop = window.scrollY;
        const alturaVentana = window.innerHeight;

        const nav = document.querySelector("nav");
  
        // Cambia el fondo del nav al hacer scroll
        if (nav) {
            if (scrollTop > alturaVentana * 0.1) {
                document.querySelector("nav").classList.add("NavFondo");

            } else {
                document.querySelector("nav").classList.remove("NavFondo");
            }
        }
        
        /*Index.html */
        // Animaciones de tarjetas si están en pantalla
        const tarjeta1 = document.querySelector("#tarjeta1");
        const tarjeta2 = document.querySelector("#tarjeta2");

        if (tarjeta1) tarjeta1.style.animation = "aparecerIzq 3s forwards"; /* El IF lo uso por las paginas que no tienen la constante tarjeta*/
        if (tarjeta2) tarjeta2.style.animation = "aparecerDerecha 3s forwards";
 };


 /*Historia.html */
 // Muestra animaciones en historia.html al hacer el scroll
const mostrar2 = () => {
    const scrollTop = window.scrollY;
    const alturaVentana = window.innerHeight;

    const nav = document.querySelector("nav");

    // Cambia el fondo del nav al hacer scroll
    if (nav) {
        if (scrollTop > alturaVentana * 0.1) {
            nav.classList.add("NavFondo");
        } else {
            nav.classList.remove("NavFondo");
        }
    }
    const tarjetaHistoria1 = document.getElementById("tarjetaHistoria1");
    const tarjetaHistoria2 = document.getElementById("tarjetaHistoria2");
    const tarjetaHistoria3 = document.getElementById("tarjetaHistoria3");

    animarTarjeta(tarjetaHistoria1, "aparecerImagen1 1.5s ease-out forwards", "aparecerTexto1 2s ease-out forwards");
    animarTarjeta(tarjetaHistoria2, "aparecerImagen2 1.5s ease-out forwards", "aparecerTexto2 2s ease-out forwards");
    animarTarjeta(tarjetaHistoria3, "aparecerImagen1 1.5s ease-out forwards", "aparecerTexto1 2s ease-out forwards");
}

function animarTarjeta(tarjeta, animImg, animTxt) {
    if (tarjeta) {
        const distancia = tarjeta.getBoundingClientRect().top;

        if (distancia < window.innerHeight * 0.8) {
            const img = tarjeta.querySelector("img");
            const div = tarjeta.querySelector(".tarjetaDescripcion");

            if (img) {
                img.style.visibility = "visible";  //Esto se ejecuta SOLO al hacer scroll
                img.style.animation = animImg;
            }

            if (div) {
                div.style.visibility = "visible";
                div.style.animation = animTxt;
            }
        }
    }
}

/*RompeCabezas*/
//funciones de arrastrar y soltar
function dragStart(e) {
    //Almaceno lo que necesito, en este caso el id 
    e.dataTransfer.setData("text/plain", e.target.id);
}
  
function dragOver(e) {
    e.preventDefault();
}
  
function dragEnter(e) {
    const caja = e.currentTarget; 
    caja.style.backgroundColor = colorNegro;
    e.preventDefault();
    e.target.classList.add("over");
}
  
function dragLeave(e) {
    const caja = e.currentTarget; 
    caja.style.backgroundColor = colorGris;
    e.target.classList.remove("over");
}
  
function drop(e) {

    e.preventDefault();
    e.target.classList.remove("over");
  
    const id = e.dataTransfer.getData("text/plain");
    const imagen = document.getElementById(id);
  
    // Si no hay imagen en la caja
    if (!e.target.querySelector("img")) {
        e.target.innerHTML = ""; // borra texto
        e.target.appendChild(imagen);
        // Endereza la imagen al soltarla
        imagen.classList.add("img-colocada");
        // Bloquea que se siga arrastrando
        imagen.draggable = false;
        verificarRompecabezas();
    }
}


  
// Verifica si las imágenes están en el orden correcto
function verificarRompecabezas() {

    let caja1 = document.getElementById("cajasoltar1");
    let caja2 = document.getElementById("cajasoltar2");
    let caja3 = document.getElementById("cajasoltar3");

    const cajas = [ caja1, caja2, caja3 ];
  
    const ordenCorrecto = ["imagen1", "imagen2", "imagen3"];
    const mensaje = document.getElementById("mensaje");
  
    let imagenesColocadas = [];
    let completo = true;
  
    // Verifico si todas las cajas tienen imágenes para saber si completó
    for (let i = 0; i < cajas.length; i++) {
      const img = cajas[i].querySelector("img");
      if (!img) {
        completo = false;
        break;
      }
      imagenesColocadas.push(img.id);
    }
  
    if (!completo) {
      mensaje.style.display = "none";
      return;
    }
  
    /*Verifico que esté en orden correcto con una condicion en este caso de igualdad con el every*/
    const esCorrecto = imagenesColocadas.every((id, i) => id === ordenCorrecto[i]);

    // Crear la imagen combinada como una sola foto grande para mostrar el fin del rompe Cabeza
    const contenedorFoto = document.createElement("div");
    contenedorFoto.className = "foto-completa-container";
    for (let id of imagenesColocadas) {
        const imgOriginal = document.getElementById(id);
        if (imgOriginal) {
            const copia = imgOriginal.cloneNode(true);
            copia.draggable = false;
            contenedorFoto.appendChild(copia);
        }
    }

    // Agrega la foto final después de la sección del rompecabezas
    const seccion = document.querySelector("section.rompecabezas");
    if (seccion && contenedorFoto) {
        seccion.insertAdjacentElement("afterend", contenedorFoto);
    }
  
    //Borrar las cajas para que quede la imagen completa
    if (caja1) caja1.remove();
    if (caja2) caja2.remove();
    if (caja3) caja3.remove();

    //Borrar el titulo
    let titulo = document.querySelector("h2.titulo")
    if (titulo) titulo.remove();

     // Muestra el mensaje según si fue correcto o no la posicion de las imagenes
    if (esCorrecto) {
      mensaje.innerHTML  = "Felicitaciones!!<br>Puzzle correctamente resuelto";
    } else {
      //le agrego un icono que busque en la web porque el original no lo tengo
      mensaje.innerHTML  = "Lo sentimos ,Puzzle no resuelto.<br>Prueba otra vez <img src='./imagenes/icono.png' style='margin-top:10px; width:50px;'>";
    }
    
    mensaje.style.display = "block";

    // Le doy un tiempo para que aparezca el mensaje despues de la animacion de la imagen del puzzle
    setTimeout(() => {
        contenedorFoto.insertAdjacentElement("afterend", mensaje);
        mensaje.className = "mensaje-animado";
    }, 6000);
}
  

//Reiniciamos toda la pagina por completo en el boton de poraprueba.html
function reinicio() {
    window.location.reload();
 }
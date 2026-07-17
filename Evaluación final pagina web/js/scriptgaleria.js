const imagenes = document.querySelectorAll(".item img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const cerrar = document.querySelector(".cerrar");
const siguiente = document.querySelector(".siguiente");
const anterior = document.querySelector(".anterior");

let imagenActual = 0;

if(imagenes.length > 0){
    imagenes.forEach((img,index)=>{
        img.addEventListener("click",()=>{
            imagenActual = index;
            mostrarImagen();
        });
    });
}

function mostrarImagen(){
    lightbox.classList.add("active");
    lightboxImg.src = imagenes[imagenActual].src;
}

if(cerrar){
    cerrar.addEventListener("click",()=>{
        lightbox.classList.remove("active");
    });
}


if(lightbox){
    lightbox.addEventListener("click",(e)=>{
        if(e.target===lightbox){
            lightbox.classList.remove("active");
        }
    });
}


if(siguiente){
    siguiente.addEventListener("click",()=>{
        imagenActual++;
        if(imagenActual>=imagenes.length){
            imagenActual=0;
        }
        mostrarImagen();
    });
}

if(anterior){
    anterior.addEventListener("click",()=>{
        imagenActual--;
        if(imagenActual<0){
            imagenActual=imagenes.length-1;
        }
        mostrarImagen();
    });
}
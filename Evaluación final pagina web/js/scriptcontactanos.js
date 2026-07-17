const fecha = document.querySelector('input[type="date"]');

if (fecha) {
    const hoy = new Date();
    const year = hoy.getFullYear();
    const month = String(hoy.getMonth() + 1).padStart(2, "0");
    const day = String(hoy.getDate()).padStart(2, "0");
    fecha.min = `${year}-${month}-${day}`;
}

const formulario = document.getElementById("formContacto");
if (formulario) {
    formulario.addEventListener("submit", function(e){
        e.preventDefault();
        
        const nombre = formulario.querySelector('input[type="text"]').value.trim();
        const correo = formulario.querySelector('input[type="email"]').value.trim();
        const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(nombre === ""){
            mostrarMensaje("Por favor ingresa tu nombre.", "error");
            return;
        }

        if(!correoValido.test(correo)){
            mostrarMensaje("Ingresa un correo electrónico.", "error");
            return;
        }

        mostrarMensaje(
            "☕ ¡Gracias por escribirnos! Tu solicitud fue enviada correctamente.",
            "exito"
        );
        formulario.reset();
    });
}

function mostrarMensaje(texto, tipo){
    let mensaje = document.querySelector(".mensaje-formulario");
    if(!mensaje){
        mensaje = document.createElement("div");
        mensaje.classList.add("mensaje-formulario");
        formulario.prepend(mensaje);
    }

    mensaje.textContent = texto;
    if(tipo === "error"){
        mensaje.classList.remove("mensaje-exito");
        mensaje.classList.add("mensaje-error");
    }else{
        mensaje.classList.remove("mensaje-error");
        mensaje.classList.add("mensaje-exito");
    }

    setTimeout(() => {
        mensaje.remove();
    }, 4000);
}




mapas.forEach((mapa, index)=>{
    mapa.style.cursor = "pointer";
    mapa.addEventListener("click", ()=>{
        window.open(
            enlacesMapas[index],
            "_blank"
        );
    });
});


const redes = document.querySelectorAll(
    ".redes-sociales a"
);

const enlacesRedes = {
    instagram:"https://instagram.com",
    facebook:"https://facebook.com",
    tiktok:"https://tiktok.com",
    whatsapp:"https://www.whatsapp.com/download/desktop?lang=es"
};
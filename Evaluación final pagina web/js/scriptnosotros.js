const counters = document.querySelectorAll(".counter");
let started = false;

function startCounters(){
    if(started) return;
    const section = document.querySelector(".counter-section");
    const top = section.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
        started = true;
        counters.forEach(counter=>{
            const target = +counter.dataset.target;
            let current = 0;
            const increment = target / 180;
            function update(){
                current += increment;
                if(current < target){
                    counter.innerText = Math.floor(current).toLocaleString();
                    requestAnimationFrame(update);
                }else{
                    counter.innerText = target.toLocaleString() + "+";
                }
            }
            update();
        });
        document.querySelectorAll(".counter-card").forEach((card,index)=>{
            setTimeout(()=>{
                card.classList.add("show");
            },index*180);
        });
    }
}

window.addEventListener("scroll",startCounters);
window.addEventListener("load",startCounters);







const comparativa = document.querySelector(".comparativa");
const filas = document.querySelectorAll(".tabla-stage tbody tr");
const iconos = document.querySelectorAll(".tabla-stage td i");

let tablaAnimada = false;
const observerTabla = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting && !tablaAnimada){
            tablaAnimada = true;
            animarTabla();
        }
    });
},{
    threshold:0.35
});

observerTabla.observe(comparativa);

filas.forEach(fila=>{
    fila.style.opacity="0";
    fila.style.transform="translateY(40px)";
    fila.style.transition=".8s ease";
});

function animarTabla(){
    filas.forEach((fila,index)=>{
        setTimeout(()=>{
            fila.style.opacity="1";
            fila.style.transform="translateY(0)";
        },index*180);
    });
    setTimeout(animarIconos,500);
}

function animarIconos(){
    iconos.forEach((icon,index)=>{
        icon.animate([
            {
                transform:"scale(.3)",
                opacity:0
            },

            {
                transform:"scale(1.25)",
                opacity:1
            },

            {
                transform:"scale(1)"
            }
        ],{
            duration:500,
            delay:index*70,
            fill:"forwards"
        });
    });
}

const decoraciones = document.querySelectorAll(".deco");
comparativa.addEventListener("mousemove",(e)=>{
    const rect = comparativa.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    decoraciones.forEach((deco,index)=>{
        const velocidad = (index + 1) * 8;
        deco.style.transform =
        `translate(${x*velocidad}px, ${y*velocidad}px)`;
    });
});

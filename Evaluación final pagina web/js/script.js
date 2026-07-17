const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");
let index = 0;
let intervalo;

if(slides.length > 0){
    function mostrarSlide(i){
        slides.forEach(slide=>{
            slide.classList.remove("active");
        });

        dots.forEach(dot=>{
            dot.classList.remove("active");
        });
        slides[i].classList.add("active");
        dots[i].classList.add("active");
    }

    function siguiente(){
        index++;
        if(index >= slides.length){
            index = 0;
        }
        mostrarSlide(index);
    }

    function anterior(){
        index--;
        if(index < 0){
            index = slides.length - 1;
        }
        mostrarSlide(index);
    }

    next.addEventListener("click",()=>{
        siguiente();
        reiniciarAuto();
    });

    prev.addEventListener("click",()=>{
        anterior();
        reiniciarAuto();
    });

    dots.forEach((dot,i)=>{
        dot.addEventListener("click",()=>{
            index = i;
            mostrarSlide(index);
            reiniciarAuto();
        });
    });

    function autoPlay(){
        intervalo = setInterval(()=>{
            siguiente();
        },5000);
    }

    function reiniciarAuto(){
        clearInterval(intervalo);
        autoPlay();
    }

    mostrarSlide(index);
    autoPlay();
}

    
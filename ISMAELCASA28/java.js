const pages = document.querySelectorAll(".page");

let current = 0;

function nextPage(){

    if(current < pages.length){

        pages[current].classList.add("flipped");

        current++;
    }
}

function prevPage(){

    if(current > 0){

        current--;

        pages[current].classList.remove("flipped");
    }
}

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", ()=>{

    noBtn.style.position="absolute";

    noBtn.style.left=Math.random()*70+"%";

    noBtn.style.top=Math.random()*70+"%";
});

/* CORAZONES */

function crearCorazon(){

    const heart=document.createElement("div");

    heart.classList.add("corazon");

    heart.innerHTML="💙";

    heart.style.left=
    Math.random()*window.innerWidth+"px";

    heart.style.fontSize=
    (15+Math.random()*25)+"px";

    heart.style.animationDuration=
    (3+Math.random()*5)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);
}

setInterval(crearCorazon,300);
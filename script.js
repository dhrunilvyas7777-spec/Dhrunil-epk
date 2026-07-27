const sections = document.querySelectorAll(
".hero,.statement,.ep,.about,.contact"
);

const reveal = () => {

sections.forEach(sec=>{

const top = sec.getBoundingClientRect().top;

if(top < window.innerHeight-120){

sec.classList.add("show");

}

});

};

window.addEventListener("scroll",reveal);

reveal();

const heroImg = document.querySelector(".hero-img img");

window.addEventListener("scroll",()=>{

heroImg.style.transform =
`translateY(${window.scrollY*0.12}px) scale(1.05)`;

});
// ===========================
// Sticky Header
// ===========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.12)";
        header.style.height = "80px";

    } else {

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.08)";
        header.style.height = "90px";

    }

});

// ===========================
// Reveal Animation
// ===========================

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.2
});

document.querySelectorAll(".card").forEach(card=>{

observer.observe(card);

});

// ===========================
// Floating Animation
// ===========================

const machine = document.querySelector(".right img");

let angle = 0;

setInterval(()=>{

angle += 0.02;

machine.style.transform =
`translateY(${Math.sin(angle)*10}px)`;

},20);

// ===========================
// Button Hover Glow
// ===========================

document.querySelectorAll(".btn1,.btn2").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.boxShadow="0 15px 35px rgba(214,40,40,.35)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.boxShadow="none";

});

});

// ===========================
// Smooth Scroll
// ===========================

document.querySelectorAll("a").forEach(link=>{

link.addEventListener("click",function(e){

let href=this.getAttribute("href");

if(href.startsWith("#")){

e.preventDefault();

document.querySelector(href).scrollIntoView({

behavior:"smooth"

});

}

});

});

// ===========================
// Mouse Glow Effect
// ===========================

const glow=document.createElement("div");

glow.style.position="fixed";
glow.style.width="250px";
glow.style.height="250px";
glow.style.borderRadius="50%";
glow.style.background="radial-gradient(circle, rgba(214,40,40,.15), transparent)";
glow.style.pointerEvents="none";
glow.style.transform="translate(-50%,-50%)";
glow.style.zIndex="-1";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";
glow.style.top=e.clientY+"px";

});

// ===========================
// Hero Text Animation
// ===========================

const title=document.querySelector(".left h1");

title.animate(

[
{
opacity:0,
transform:"translateY(50px)"
},
{
opacity:1,
transform:"translateY(0)"
}
],

{
duration:1200,
fill:"forwards"
}

);

// ===========================
// Card Hover Tilt
// ===========================

document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;
const y=e.clientY-rect.top;

const rx=-(y-rect.height/2)/18;
const ry=(x-rect.width/2)/18;

card.style.transform=
`perspective(800px)
rotateX(${rx}deg)
rotateY(${ry}deg)
translateY(-8px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="rotateX(0) rotateY(0)";

});

});
// ======================================
// İREM & SERTAN DİJİTAL DAVETİYE
// ======================================

// -------------------------------
// LOADER
// -------------------------------

window.addEventListener("load",()=>{

const loader=document.getElementById("loader");

const hero=document.querySelector(".hero-content");

hero.style.opacity="0";
hero.style.transform="translateY(50px)";

setTimeout(()=>{

loader.style.opacity="0";

hero.style.transition="1.2s ease";
hero.style.opacity="1";
hero.style.transform="translateY(0)";

setTimeout(()=>{

loader.style.display="none";

},900);

},1200);

});

// -------------------------------
// ZARFI AÇ
// -------------------------------

const button=document.getElementById("openInvitation");

const envelope=document.querySelector(".envelope");

button.addEventListener("click",()=>{

button.disabled=true;

button.textContent="Açılıyor...";

document.getElementById("envelopeSection").scrollIntoView({

behavior:"smooth"

});

setTimeout(()=>{

envelope.classList.add("open");

},700);

setTimeout(()=>{

envelope.classList.add("float");

},1800);

setTimeout(()=>{

document.getElementById("countdown").scrollIntoView({

behavior:"smooth"

});

},3300);

});

// -------------------------------
// GERİ SAYIM
// -------------------------------

const weddingDate=new Date("2026-08-23T18:00:00").getTime();

const days=document.getElementById("days");
const hours=document.getElementById("hours");
const minutes=document.getElementById("minutes");
const seconds=document.getElementById("seconds");

function updateCountdown(){

const now=new Date().getTime();

const distance=weddingDate-now;

if(distance<=0){

days.textContent="00";
hours.textContent="00";
minutes.textContent="00";
seconds.textContent="00";

return;

}

const d=Math.floor(distance/(1000*60*60*24));

const h=Math.floor((distance%(1000*60*60*24))/(1000*60*60));

const m=Math.floor((distance%(1000*60*60))/(1000*60));

const s=Math.floor((distance%(1000*60))/1000);

days.textContent=String(d).padStart(2,"0");
hours.textContent=String(h).padStart(2,"0");
minutes.textContent=String(m).padStart(2,"0");
seconds.textContent=String(s).padStart(2,"0");

}

updateCountdown();

setInterval(updateCountdown,1000);
// -------------------------------
// SCROLL ANİMASYONU
// -------------------------------

const sections=document.querySelectorAll("section");

const sectionObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:0.15
});

sections.forEach(section=>{

sectionObserver.observe(section);

});

// -------------------------------
// FOTOĞRAF ANİMASYONU
// -------------------------------

const photos=document.querySelectorAll(".photos img");

const photoObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0) scale(1)";

}

});

},{
threshold:0.2
});

photos.forEach(photo=>{

photo.style.opacity="0";

photo.style.transform="translateY(60px) scale(.95)";

photo.style.transition="1s ease";

photoObserver.observe(photo);

});

// -------------------------------
// LIGHTBOX
// -------------------------------

const lightbox=document.getElementById("lightbox");

const lightboxImage=document.getElementById("lightboxImage");

photos.forEach(photo=>{

photo.addEventListener("click",()=>{

lightbox.style.display="flex";

lightboxImage.src=photo.src;

document.body.style.overflow="hidden";

});

});

lightbox.addEventListener("click",()=>{

lightbox.style.display="none";

document.body.style.overflow="auto";

});

// -------------------------------
// HERO PARALLAX
// -------------------------------

window.addEventListener("scroll",()=>{

const scroll=window.scrollY;

document.querySelector(".hero").style.backgroundPositionY=(scroll*0.4)+"px";

});

// -------------------------------
// KONSOL
// -------------------------------

console.log("İrem & Sertan Dijital Davetiye Hazır ❤️");
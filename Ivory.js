let sign=document.querySelector(".sign")
let log=document.querySelector(".mlog-overlay")
let cart=[]
let item=document.querySelectorAll(".Item")
let contact=document.querySelector(".fir")
let form=document.querySelector(".formcon")
let close=document.querySelector(".closeBtn")
let reserve=document.querySelector(".sec")
let book=document.querySelector(".book")
gsap.registerPlugin(ScrollTrigger);
gsap.defaults({
  ease: "power2.out",
  duration: 0.7,
});
const lenis = new Lenis({
  smooth: true
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

lenis.on("scroll", ScrollTrigger.update)
item.forEach((e)=>{
e.addEventListener("click",()=>{
  let card=e.closest(".am2")
  let named=card.querySelector(".caffe").textContent;
  let par=card.querySelector(".par").textContent;
  let add=e.closest(".add")
  let price=add.querySelector(".price").textContent
  let obj={
    naam:named,
    price:price,
    par:par,
  }
  console.log(obj)
})
})
contact.addEventListener("click",()=>{
  form.style.display="flex"
})
close.addEventListener("click",()=>{
  form.style.display="none"
})
function goreserve(){
  window.location.href="Reserve.html"
}
reserve.addEventListener("click",()=>{
  goreserve()
})
sign.addEventListener("click",()=>{
  openLogin()
})
function openLogin(){
log.classList.add("active");
}

function closeLogin(){
log.classList.remove("active");
}
gsap.to(".image",{
  y: -120,
  ease: "none",
  scrollTrigger:{
    trigger:"#home",
    start:"top top",
    end:"bottom top",
    scrub:1
  }
})
gsap.utils.toArray(".americano").forEach((card)=>{
  gsap.from(card,{
    opacity:0,
    y:60,
    scrollTrigger:{
      trigger:card,
      start:"top 85%"
    }
  })
})
gsap.from(".head1 h1",{
  y:40,
  opacity:0,
  scrollTrigger:{
    trigger:"#story",
    start:"top 85%"
  }
})
gsap.from(".aimg",{
  x:-120,
  opacity:0,
  scrollTrigger:{
    trigger:"#story",
    start:"top 80%"
  }
})
gsap.from(".p1",{
  x:120,
  opacity:0,
  scrollTrigger:{
    trigger:"#story",
    start:"top 80%"
  }
})
gsap.from(".footer-column",{
  y:50,
  opacity:0,
  stagger:0.15,
  scrollTrigger:{
    trigger:".section5",
    start:"top 85%"
  }
})
ScrollTrigger.refresh()





gsap.to(".divider span",{
  width:"60%",
  duration:1,
  ease:"power2.out",
  scrollTrigger:{
    trigger:".divider",
    start:"top 80%"
  }
})
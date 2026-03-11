gsap.registerPlugin(ScrollTrigger);
gsap.defaults({
  ease: "power2.out",
  duration: 0.8
});
let cart=[]
let item=document.querySelectorAll(".Item")
let contact=document.querySelector(".fir")
let form=document.querySelector(".formcon")
let close=document.querySelector(".closeBtn")
let reserve=document.querySelector(".sec")
let book=document.querySelector(".book")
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

gsap.utils.toArray(".americano").forEach((card, i)=>{
  gsap.from(card,{
    opacity:0,
    y:60,
    duration:0.6,
    delay:i * 0.1,
    ease:"power2.out",
    scrollTrigger:{
      trigger:card,
      start:"top 85%"
    }
  })
})

gsap.from(".head1 h1",{
  y:40,
  opacity:0,
  duration:0.8,
  ease:"power2.out",
  scrollTrigger:{
    trigger:"#story",
    start:"top 85%"
  }
})

gsap.from(".aimg",{
  x:-150,
  opacity:0,
  duration:1,
  delay:0.2,
  ease:"power3.out",
  scrollTrigger:{
    trigger:"#story",
    start:"top 75%",
    scrub:0.8
  }
})

gsap.from(".p1",{
  x:150,
  opacity:0,
  duration:1,
  delay:0.4,
  ease:"power3.out",
  scrollTrigger:{
    trigger:"#story",
    start:"top 75%"
  }
})
gsap.from(".footer-column",{
  y:60,
  opacity:0,
  duration:0.8,
  stagger:0.2,
  ease:"power2.out",
  scrollTrigger:{
    trigger:".section5",
    start:"top 85%"
  }
})

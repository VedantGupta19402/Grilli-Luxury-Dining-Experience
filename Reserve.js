gsap.registerPlugin(ScrollTrigger);
gsap.defaults({
  ease: "power2.out",
  duration: 0.7,
});
let book=document.querySelector(".book")
function reserveTable() {
Swal.fire({
  title: "Table Reserved ☕",
  text: "Ivory Roast looks forward to welcoming you.",
  icon: "success",
  background: "#3F3028",
  color: "#F2E6D8",
  confirmButtonColor: "#776e61",
  confirmButtonText: "See You Soon",
  backdrop: `
    rgba(0,0,0,0.7)
  `
});
}
book.addEventListener("click",()=>{
  reserveTable()
})
gsap.timeline({
  scrollTrigger:{
    trigger:".reserve",
    start:"top 80%"
  }
})

.from(".tab",{
  scale:1.1,
  opacity:0,
  duration:0.8
})

.from(".ht",{
  y:40,
  opacity:0,
  duration:0.6
},"-=0.4")

.from(".re",{
  y:60,
  opacity:0,
  duration:0.6
},"-=0.3")

.from(".re3 > div",{
  y:30,
  opacity:0,
  stagger:0.15,
  duration:0.4
})
.fromTo(".book",
  {opacity:0,y:20},
  {opacity:1,y:0,duration:0.4}
)
gsap.registerPlugin(ScrollTrigger);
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

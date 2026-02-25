let cart=[]
let item=document.querySelectorAll(".Item")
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





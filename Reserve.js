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

import { foodCartItems } from "../../../data/data";
import { foodCart } from "../../commponent/foodCarts";
import { modal } from "../../commponent/modal";



let foodCart1 = `<h2 class="text-4 font-[500] py-3 mt-4">Foods & Drinks</h2>`

let foodCarts = foodCartItems.map(function(item){
    return foodCart(item)
})



let foodCart2 = ` 
<div class="grid grid-cols-4 gap-4 mb-[20px]">
   ${foodCarts.join(" ")}
 </div>`
 
 let foodCart3 = foodCart1 + foodCart2;


 let modalSection = document.getElementById("modalSection")

let foodCartElement = document.getElementById("foodCartElement")





//  add modal
foodCartElement.addEventListener('click' , function(item) {
let cartitem = item.target.getAttribute('data-food_id')
let output = foodCartItems.find(function(item){
  return item.id == cartitem
})


console.log(output )



  let classname = item.target.classList.contains('foodCartitems')


  if(classname == true){
    modalSection.innerHTML = modal(output)

  }
})




// remove modal
modalSection.addEventListener('click' , function(item){

  let classname = item.target.classList.contains('closemodal')
  if(classname == true){
  modalSection.innerHTML = '' 
  }
})






 export default foodCart3
import { foodCategory } from "../../commponent/foodCategory";
import { foodCategoryList } from "../../../data/data";

let Category1 = `<h2 class="text-4 font-[500] py-3">Explore Categories </h2>`


let foodCartItems = foodCategoryList.map(function(item) {
  return foodCategory(item)
})


let Category2 = ` <div class="grid grid-cols-5 gap-x-4">
                    
                   ${foodCartItems.join(" ")}

                  </div>`

 let Category3 = Category1 + Category2 ;

 export {
    Category3
 }
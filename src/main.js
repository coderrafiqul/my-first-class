import { Header1 } from "./sections/header/header";
import leftSidebarElements from "./sections/leftSidebar/leftSidebar";
import { Banner1 } from "./sections/mainSection/banner";
import foodCart3 from "./sections/mainSection/foodCart";

import { Category3 } from "./sections/mainSection/foodCategory";



let leftSidebar = document.getElementById('leftSidebar');
leftSidebar.innerHTML = leftSidebarElements;


let Header = document.getElementById("Header")
Header.innerHTML = Header1 


let Banner = document.getElementById("Banner")
Banner.innerHTML = Banner1


let Category =  document.getElementById("Category")
Category.innerHTML = Category3

let foodCartElement = document.getElementById("foodCartElement")
foodCartElement.innerHTML = foodCart3
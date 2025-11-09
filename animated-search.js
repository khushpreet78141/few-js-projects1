const searchEl = document.querySelector(".fa-magnifying-glass");
const containerEl = document.querySelector(".container");

let active = document.querySelector("active")

searchEl.addEventListener("click",()=>{
    containerEl.classList.toggle("active");
    containerEl.classList.toggle(".container")
    
})


    
   
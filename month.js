
const monthEL = document.querySelector("h1")
const fulldate = document.querySelector("p")
const daysEl = document.querySelector(".days")



const monthinx = new Date().getMonth()
const firstday = new Date(new Date().getFullYear(), monthinx, 1).getDay() - 1;
const lastday = new Date(new Date().getFullYear(), monthinx + 1, 0).getDate();


const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
]
let day = "";
monthEL.textContent = months[monthinx];
fulldate.textContent = new Date().toDateString();
for (let index = firstday; index > 0; index--) {
    day += `<div class="empty"></div>`
    
    
}
for (let i = 1; i <= lastday; i++) {
    if(i===new Date().getDate()){
        day+=`<div class="today">${i}</div>`

    }
    else{
        day+=`<div>${i}</div>`
    }
    
}
daysEl.innerHTML = day;
const counterEl = document.querySelector(".counter")
const barEl = document.querySelector(".loadingbar2")
let index = 0;
function update(){
    counterEl.textContent = index + "%"
    barEl.style.width = index + "%"
    index++;
    if (index<101) {
        
        setTimeout(update,20);
    }
}
update()

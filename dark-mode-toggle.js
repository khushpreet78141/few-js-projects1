const circleEl = document.querySelector(".circle")
const containerEl = document.querySelector(".container")
const toggleEl = document.querySelector(".toggle")
let darkmode = false;

circleEl.addEventListener("click", () => {
    if (!darkmode) {
        containerEl.style.background = "black"
        circleEl.style.transform = "translateX(40px)"
        circleEl.style.transition = "all 0.4s linear"
        circleEl.style.background = "black"
        toggleEl.style.background = "white"
        darkmode = true;

    }
    else {
        containerEl.style.background = "white"
        circleEl.style.transform = "translateX(0)"
        circleEl.style.transition = "all 0.4s linear"
        circleEl.style.background = "white"
        toggleEl.style.background = "rgba(128, 128, 128, 0.339)"

        darkmode = false;
    }


})

// IFrame JS
const iframe = document.getElementById("body_Iframe");

const loadPage1 = () => {
    iframe.src = "pages/page1.html"
}

const loadPage2 = () => {
    iframe.src = "pages/page2.html"
}

const loadPage3 = () => {
    iframe.src = "pages/page3.html"
}

// Header Transitions
window.addEventListener("load", () => {document.querySelector("div.header p.headerText").classList.add("loaded");})
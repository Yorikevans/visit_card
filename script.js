let about = document.querySelector('#about')
let info_peh = document.querySelector('#info_peh')
let contact = document.querySelector('#contact')

about.className = "active_btn"
document.querySelector(".about").id = "active"

about.addEventListener('click', ()=>{
    document.querySelector(".active_btn").className = " "
    about.className = "active_btn"
    document.querySelector(".about").id = "active"
    document.querySelector(".peh").id = ""
    document.querySelector(".contact").id = ""
})
info_peh.addEventListener('click', ()=>{
    document.querySelector(".active_btn").className = " "
    info_peh.className = "active_btn"
    document.querySelector(".about").id = ""
    document.querySelector(".contact").id = ""
    document.querySelector(".peh").id = "active"
})
contact.addEventListener('click', ()=>{
    document.querySelector(".active_btn").className = " "
    document.querySelector(".about").id = ""
    document.querySelector(".contact").id = "active"
    document.querySelector(".peh").id = ""
    contact.className = "active_btn"
})
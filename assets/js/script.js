const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]')
const popoverList = [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl))


$(document).ready(function(){
//cambia fondo de h1
$('h1').on("click" , function(){
    $(this).css ({"color":"white" , "background-color":"red"})
    })

//al hacer click se enconden las tarjetas
$('h2').on("dblclick" , function(){
    $('.card').hide({})
    })


//al pasar por el h2 vuelve a mostrar las tarjetas
$('h2').hover(function(){
    $('.card').show()
    })





})




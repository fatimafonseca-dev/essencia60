// JAVASCRIPT DO PROJETO ESSÊNCIA 60+

console.log("Bem-vindo ao Essência 60+!");

document.addEventListener("DOMContentLoaded", function() {

    console.log("A página foi carregada corretamente.");

    // FORMULÁRIO DE COMPANHIA SOCIAL

    const formularioCompanhia = document.getElementById("formulario-companhia");

    // BLOQUEIO DO ENVIO DE DADOS

formularioCompanhia.addEventListener("submit", function(event) {
    event.preventDefault();
});

    const botaoCompanhia = formularioCompanhia.querySelector("button");

    botaoCompanhia.addEventListener("click", function() {

if (formularioCompanhia.reportValidity()) {

    document.getElementById("mensagem-companhia").hidden = false;

}       

    });

    // FORMULÁRIO DE VOLUNTARIADO

    const formularioVoluntario = document.getElementById("formulario-voluntario");

 // BLOQUEIO DO ENVIO DE DADOS

formularioVoluntario.addEventListener("submit", function(event) {
    event.preventDefault();
});   
   
const botaoVoluntario = formularioVoluntario.querySelector("button");

    botaoVoluntario.addEventListener("click", function() {

if (formularioVoluntario.reportValidity()) {

document.getElementById("mensagem-voluntario").hidden = false;
     } 
  });

});       
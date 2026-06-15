const formulario = document.querySelector("form");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    alert("Solicitação enviada com sucesso!");

    formulario.reset();

});
const botoes =
document.querySelectorAll("button");

botoes.forEach(botao=>{

botao.addEventListener("click",()=>{

alert(
"Solicitação de adoção enviada com sucesso!"
);

});

});


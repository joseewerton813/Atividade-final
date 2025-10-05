// cria referência ao form e elementos de resposta do programa
const frm = document.querySelector("form");
const resp1 = document.querySelector("h3");
const resp2 = document.querySelector("h4");

frm.addEventListener("submit", function(event) {
  event.preventDefault(); // evita envio do formulario.

  const nome = frm.inNome.value;
  const num1 = Number(frm.inNota1.value);
  const num2 = Number(frm.inNota2.value);

  const media = parseFloat(num1 + num2) / 2;

  resp1.textContent = `A média do aluno ${nome} foi ${media.toFixed(1)}`;

  
  // if e else para validar a média e definar estado de aprovação. 
    //Usamos o style color para mudar a cor de exibição.
    
  if (media >= 7) {
    resp2.textContent = "Parabéns, você foi aprovado.";
    resp2.style.color = "green";

  } else if (media >= 5 && media < 7) {
    resp2.textContent = "Infelizmente, você está de recuperação.";
    resp2.style.color = "orange";

  } else {
    resp2.textContent = "Você foi reprovado.";
    resp2.style.color = "red";
  }
});


// cria um "ouvinte" de evento, acionado quando o botão submit for clicado
// evita envio do form
// obtém valores do form
// calcula a média das notas
// cria as condições
// altera o texto e estilo da cor do elemento resp2
   
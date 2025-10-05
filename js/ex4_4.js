// cria referência ao form e elemento onde será exibida a resposta
const frm = document.querySelector("form")
const resp = document.querySelector("h3")

// "ouvinte" de evento, acionado quando o botão submit for clicado
                     // evita envio do form

  // obtém e converte o conteúdo do campo inHoraBrasil

function calcularFuso (){

var horaBrasil = Number(inHoraBrasil.value);
// se não preecheu NAN

if (inHoraBrasil.value == " " || isNaN(horaBrasil)){

    alert("informe a hora no Brasil corretamente.");
//exibe alerta em hora brasil.focus(); // posiciona em inHoraBrasil
    return;
}

var horaFranca = horaBrasil + 5; //calcula o o horário na frança

//se passar das 24 horas na franca...

if (horaFranca > 24) {

    horaFranca = horaFranca - 24;// subtrai 24
}

// exibe resposta (altera conteudo do elemento outHoraFranca)
outHoraFranca.textContent = "Hora na frança : " + horaFranca.toFixed(2);

}
// cria uma referência ao elemento btExibir e registra o evento assciado a function
var btExibir = document.getElementById("btExibir");
btExibir.addEventListener("click", calcularFuso)

       // calcula o horário na França

               // se passar das 24 horas na Franca
           // ... subtrai 24
  

  // exibe a resposta (altera o conteúdo do elemento h3 da página) 


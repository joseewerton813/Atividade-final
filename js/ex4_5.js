const frm = document.querySelector("form") // obtém elementos da página
const resp = document.querySelector("h3")


function calcularRaiz (){

    //criar uma referencia aos elementos da página

    var inNumero = document.getElementById("inNumero");
    var outResposta = document.getElementById("outResposta");
    
    var numero = Number(inNumero.value);// obtem conteúdo do campo inNumero
    
    // se naõ preecheu ou Not-a-Number (NaN)
    if (numero == 0 || isNaN(numero)){

        alert ("infome um número valido... "); // exibe alerta inNumero.focus();
        //posiciona no campo inNumero 
        return;// retorna

    
    }

    var raiz = Math.sqrt(numero);// calcula a raiz quadrada do numero
    // se valor da var raiz = a este valor arredondado para baixo..

    if (raiz == Math.floor(raiz)) {

        outResposta.textContent = "Raiz : " + raiz; // mostra a raiz

    }else {

        //se não , exibe mensagem indicando que não há raiz exata.
        outResposta.textContent = "Não a raiz exata para " + numero;
    }

}
// cria referencia ao elemento btExibir e registra evento que irá carregar a function
var btExibir = document.getElementById("btExibir");
btExibir.addEventListener("click", calcularRaiz);

// evita envio do form

// obtém número digitado no form

// calcula raiz quadrada do número

// se valor da raiz for um número inteiro
// ...mostra a raiz
// senão,
// ...mostra mensagem


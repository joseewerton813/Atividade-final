const frm = document.querySelector("form")   // obtém elementos da página
const resp1 = document.querySelector("#outResp1")
const resp2 = document.querySelector("#outResp2")
const resp3 = document.querySelector("#outResp3")

function calcularNotas (){

    //cria uma referencia aos elementos da página

var inSaque = document.getElementById("inSaque");
var OutNotasCem =  document.getElementById("OutNotasCem");
var OutNotasCinquenta = 
document.getElementById("OutNotasCinquenta");
var OutNotasDez = document.getElementById("OutNotasDez");


// limpa mensagens ( caso , segunda execução)
OutNotasCem.textContent = "";
OutNotasCinquenta.textContent = "";
OutNotasDez.textContent = "";

var saque = Number(inSaque.value);// convernte o conteudo do campo inSaque
// se não preencheu ou not-a-number(NaN)

if (saque == 0 || isNaN (saque)){

alert ("INFORME O VALOR DO SAQUE CORRETAMENTE");// Exibe alerta inSaque.focus

}

//verifica se saque não é multiplo de 10
if (saque % 10 !=0 ){

    alert ("Valor invalido para notas disponiveis (R$ 10, 50, 100) ");
    inSaque.focus();
    return;
}

//calcular notas de 100, 50 e 10 
var notasCem = Math.floor(saque/ 100);
var resto = saque % 100;
var notasCinquenta = Math.floor(resto / 50);
resto = resto % 50;
var notasDez = Math.floor(resto / 10);

// exibir notas apenas se houver
if (notasCem > 0) {

    OutNotasCem.textContent = "Notas de R$ 100 : " + notasCem;

}

if (notasCinquenta > 0){

    OutNotasCinquenta.textContent = "Notas de R$ 50 : " + notasCinquenta;

}

if (notasDez > 0){

    OutNotasDez.textContent = "Notas de R$ 10 : " + notasDez;

}




}

// cria referencia ao elemento btExibir e associa a function ao evento click

var btExibir = document.getElementById("btExibir");
btExibir.addEventListener("click", calcularNotas);





// "escuta" evento submit do form
// evita envio do form

// obtém valor do saque

// se saque não é múltiplo de 10

// calcula notas de 100
// quanto sobra para pagar
// calcula notas de 50
// quanto ainda sobra
// calcula notas de 10

// exibe as notas se houver

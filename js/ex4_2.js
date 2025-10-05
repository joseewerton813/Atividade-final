// cria referência ao form e elemento onde será exibida a resposta
const frm = document.querySelector("form")
const resp = document.querySelector("h3")

function calcularPeso (){
    //cria a referência aos elementos manipulados pela function
    var inNome = document.getElementById("inNome");
    var rbMasculino = document.getElementById("rbMasculino");
    var rbFeminino = document.getElementById("rbFeminino");
    var inAltura = document.getElementById("inAltura");
    var OutResposta = document.getElementById("OutResposta");

    // obtem conteudo dos campos de edição da página

    var nome = inNome.value;
    var masculino = rbMasculino.checked;
    var feminino = rbFeminino.checked;
    var altura = Number(inAltura.value);

    // verifica se o nome foi preenchido e o sexo selecionado

    if (nome == "" || (masculino == false && feminino == false)) {

        alert("por favor, informe o nome e selecione o sexo...");
        inNome.focus(); //posiciona (joga o foco) no campo de edição em nome.
        return; 
    

    }
    
    // se altura vazio "0" ou Nan : Not a Number(um texto for informado, por exemplo)

    if (altura == 0 || isNaN(altura)) {

     alert("Por favor, infome a altura correntamente.");
     inAltura.focus();
     return;
    }

    //se masculino ( significa se masculino == true)
    if (masculino){
        var peso = 22 * Math.pow(altura,2);
        //Math.pow eleva ao quadrado.
    }else {

        var peso = 21 * Math.pow(altura,2);

    }

    //apresenta a resposta (altera o conteudo da linha outResposta)

    OutResposta.textContent = nome + ": Seu peso ideal é " + peso.toFixed(3) + "Kg";
    
}

// cria referência ao elemento btCalcular e registra o evento a função calcularPeso
var btCalcular = document.getElementById("btCalcular");
btCalcular.addEventListener("click", calcularPeso);
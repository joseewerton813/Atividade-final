const frm = document.querySelector("form") // obtém elementos da página
const resp = document.querySelector("h3")





function verficarParOrImp (){

  var inNumero = document.getElementById("inNumero");

  var numero = Number(inNumero.value);

  if (numero % 2 == 0) {  

    resp.innerText = `${numero} é par`
 
  }else {
    resp.innerText = `${numero} é impar` 
  }


  }

var btResultado = document.getElementById("btResultado");

btResultado.addEventListener ("click", verficarParOrImp);
function digito(valorDoDigito){
    let digito = document.querySelector('p.screen').innerHTML;
    document.querySelector('p.screen').innerHTML = digito + valorDoDigito;
}
function limpar(){
    document.querySelector('p.screen').innerHTML = "";
}
function apagar(){
    let digitoParaApagar = document.querySelector('p.screen').innerHTML;
    document.querySelector('p.screen').innerHTML = digitoParaApagar.substring(0, digitoParaApagar.length -1);
}
function calcular(){
    let resultado = document.querySelector('p.screen').innerHTML;
    if(resultado){
        document.querySelector('p.screen').innerHTML = eval(resultado);
    }
    else{
        document.querySelector('p.screen').innerHTML;
    }
}
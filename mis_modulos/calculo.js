function calcular (num1,num2,callback){
    console.log("Realizando un cálculo...");
    return console.log(callback(num1,num2));
}

function sumar(numero1,numero2){
    let resultado = numero1 + numero2;
    console.log("ingresando a la funcion sumar");
    return resultado;
}

//exporto las funciones para q se usen otros archivos
module.exports = {sumar : sumar}

console.log(module)
//�� 1. Variáveis e Tipos de Dados//

//1. Crie uma variável nome e armazene seu nome. Mostre no console.//
let nome = "leandro";
console.log ("meu nome é", nome);

//2. Crie duas variáveis idade e altura, depois mostre no console: &quot;Tenho X
//anos e Y metros de altura&quot;
let altura = "1.80";
let idade = "16";
console.log ("tenho",idade, "anos de idade", "e",altura,"metros de altura",);

//3. Crie uma variável booleana estudando e  mostre no console se você está
//estudando ou não.
let estudante = false;
if(estudante == true){
    console.log("Ele ta estudando");
}else{ 
    console.log("Ele nao estuda");
}

//�� 2. Operadores//

//1. Some dois números e mostre o resultado no console.//
let n1 = 5
let n2 = 5
console.log ("5+5 é igual a",n1+n2);

//2. Divida dois números e mostre o resto da divisão no console.//
let nu1 = 10;
let num2 =2;
let resto = nu1 % num2;
console.log("o resto da divisão é", resto);

//3. Crie uma expressão que verifique se a idade é maior ou igual a 18.//

let id = false;
if(id == true){
    console.log("ele é maior de idade")
}else{ 
    console.log("Ele não é maior de idade");
}

//�� 3. Condições//

//1. Peça ao usuário um número com prompt e diga se ele é par ou ímpar.//

let no1 = Number(prompt("Digite um número"))
if(no1 % 2 ===0){
    alert("seu número é par!");
} else{
    alert("seu número é ímpar!");
}

//2. Peça ao usuário a idade e diga se ele pode dirigir (&gt;=18).//



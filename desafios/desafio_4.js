//desafio - 4

//Crie um programa que utilize o console.log para exibir uma mensagem de boas-vindas.

console.log("Boas-vindas!");

//Crie uma variável chamada "nome" e atribua a ela o seu nome. Em seguida, 
// utilize o console.log para exibir a mensagem "Olá, [seu nome]!" no console do navegador.

let nomeConsole = Manoela;
console.log(`Olá, ${nomeConsole}!`);
//Crie uma variável chamada "nome" e atribua a ela o seu nome. Em seguida, 
// utilize o alert para exibir a mensagem "Olá, [seu nome]!" .
alert(`Olá, ${nomeConsole}!`);

//Utilize o prompt e faça a seguinte pergunta: Qual a linguagem de programação que você mais gosta?.
// Em seguida, armazene a resposta em uma variável e mostre no console do navegador.
let p1 = prompt("Qual a linguagem de programação que você mais gosta?");
console.log(p1);

//Crie uma variável chamada "valor1" e outra chamada "valor2", atribuindo a elas valores numéricos de sua escolha. 
// Em seguida, realize a soma desses dois valores e armazene o resultado em uma terceira variável chamada "resultado". 
// Utilize o console.log para mostrar a mensagem "A soma de [valor1] e [valor2] é igual a [resultado]." no console.

let valor1 = 1;
let valor2 = 2;
let resultado = valor1 + valor2;
console.log(`A soma de ${valor1} e ${valor2} é igual a ${resultado}.`);

//Crie uma variável chamada "valor1" e outra chamada "valor2", atribuindo a elas valores numéricos de sua escolha.
// Em seguida, realize a subtração desses dois valores e armazene o resultado em uma terceira variável chamada "resultado".
// Utilize o console.log para mostrar a mensagem "A diferença entre [valor1] e [valor2] é igual a [resultado]." no console.
let resultadoSub = valor1 - valor2;
console.log(`A soma de ${valor1} e ${valor2} é igual a ${resultadoSub}.`);

//Peça ao usuário para inserir sua idade com prompt.
// Com base na idade inserida, utilize um if para verificar se a pessoa é maior ou menor de idade,
// exibindo uma mensagem apropriada no console.

let idade = prompt("Insira sua idade:");
if(idade >= 18){
    alert("Você é maior de idade")
}else{
    alert("Você é menor de idade");
}

//Crie uma variável "numero" e peça um valor com prompt verifique se é positivo, negativo ou zero.
// Use if-else para imprimir a respectiva mensagem.

let numero = parseFloat(prompt("Digite qualquer número:"));

if(numero > 0){
    alert("Número positivo");
}else if (numero == 0){
    alert("O número digitado é nulo");
}else{
    alert("O número digitado é negativo");
}
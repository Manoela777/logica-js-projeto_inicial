alert("Boas vindas ao jogo do número secreto!"); /*pode usar aspas simples ou duplas para definir a string e precisa do ponto e vírgula ao final*/
let numeroMaximo = 1000;
let /*vai ter um espaço na memória que vai guardar uma informação */
    numeroSecreto /*nome do espaço na memória, é a variável*/ = parseInt(Math.random() * numeroMaximo + 1);
console.log(numeroSecreto);
let chute; /* = prompt("Escolha um número entre 1 e 30");caixa de texto para o usuário digitar um número e esse número será armazenado na memória pela var*/

let tentativas = 1;

//enquanto chute não for igual ao número escolhido
while (chute != numeroSecreto) {
    chute = prompt(`Escolha um número entre 1 e ${numeroMaximo}`);

    if (chute == numeroSecreto) { /*apenas se esse if for realizado que o sistema realizará as ações*/
        /*alert("Você descobriu o número secreto! Parabéns! " + numeroSecreto); não irá aparecer no modal, 
        mas sim no console (inspecionar) */
        break;
    } else {
        if (chute > numeroSecreto) {
            alert(`O número secreto é menor que ${chute}`);
        } else {
            alert(`O número secreto é maior que o ${chute}`);
        }
        //tentativas = tentativas + 1;
        tentativas++;
    }
}
let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa"; //Operador ternário
//tentativas maior que 1? então tentativas, se não, tentativa
alert(`Você descobriu o número secreto ${numeroSecreto} com ${tentativas} ${palavraTentativa}! Parabéns!`);
//if (tentativas > 1){
//    alert(`Você descobriu o número secreto ${numeroSecreto} com ${tentativas} tentativas! Parabéns!`);
//}else{
//   alert(`Você descobriu o número secreto ${numeroSecreto} com ${tentativas} tentativa! Parabéns!`);
//}

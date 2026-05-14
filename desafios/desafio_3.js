//desafio - 3
//Crie um contador que comece em 1 e vá até 10 usando um loop while. Mostre cada número.

let contador = 0;

while (contador != 10) {
    contador++;
    alert(`O contador está em: ${contador}`);
}

//Crie um contador que começa em 10 e vá até 0 usando um loop while. Mostre cada número.

let contadorRev = 11;
while (contadorRev != 0) {
    contadorRev--;
    alert(`O contador reverso está em ${contadorRev}`)
}

//Crie um programa de contagem regressiva. Peça um número e conte deste número até 0,
// usando um loop while no console do navegador.

let contagem = prompt("Escolha um número para começar a contagem regressiva");

while (contagem >= 0) {
    console.log(contagem);
    contagem--;

}

//Crie um programa de contagem progressiva. Peça um número e conte de 0 até esse número,
// usando um loop while no console do navegador.

let contagemP = prompt("Escolha um número para começar a contagem progressiva");
let inicio = 0;
while (inicio <= contagemP) {
    console.log(inicio);
    inicio++;
}

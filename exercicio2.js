//Exercicio 2 - Ingresso de cinema (dependendo da idade (se é estudante ou não), as pessoas pagam diferente em relção ao valor original do ingresso)
const prompt = require('prompt-sync')();
console.log("Bem-vindo ao Cinema!");

let valorIngresso;
const valorOriginal = 20.00; // Valor original do ingresso
// BLOCO DE NOTAS: O ingresso do cinema tem regras: Preço normal: R$ 20.00, Estudante paga metade, Idoso com idade maior ou igual a 60, paga 30% de desconto, Crianças menores de 12 anos pagam gratuito. Peça o nome e idade do cliente. Calcule o preço do ingresso e exiba uma mensagem completa com os valores.
const nome = prompt("Por favor, insira seu nome: ");
const idade = parseInt(prompt("Por favor, insira sua idade: "));
if (idade < 12) {
    valorIngresso = 0.00;
} else if (idade >= 4 && idade <= 15) {
    const estudante = prompt("Você é estudante? (s/n): ").toLowerCase();
    if (estudante === "s") {
        valorIngresso = valorOriginal / 2;
    } else {
        valorIngresso = valorOriginal;
    }
} else if (idade >= 60) {
    valorIngresso = valorOriginal * 0.7;
} else {
    valorIngresso = valorOriginal;
}
console.log(`Olá, ${nome}. O valor do seu ingresso é R$ ${valorIngresso.toFixed(2)}`);

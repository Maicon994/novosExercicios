//Exercicio 3 - Idade para votar (o usuario deve inserir sua idade e o programa deve informar se ele pode ou não votar)  
const prompt = require('prompt-sync')();
console.log("Verificação de Elegibilidade para Voto");
const idade = parseInt(prompt("Por favor, insira sua idade: "));    
if (idade < 16) {
    console.log("Você não pode votar.");
} else if (idade >= 16 && idade < 18) {
    console.log("O voto é opcional para você.");
} else {
    console.log("O voto é obrigatório para você.");
}
